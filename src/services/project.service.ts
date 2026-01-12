import { projectRepository } from '../repositories/project.repository';
import { columnRepository } from '../repositories/column.repository';
import { cacheService } from './cache.service';
import { CreateProjectDTO, UpdateProjectDTO } from '../types/dto';
import { Project, Prisma } from '@prisma/client';

type ProjectWithRelations = Prisma.ProjectGetPayload<{
  include: {
    columns: { orderBy: { position: 'asc' } };
    workspace: true;
  };
}>;

export class ProjectService {
  async getProjects(workspaceId: string): Promise<Project[]> {
    return projectRepository.findByWorkspaceId(workspaceId);
  }

  async getProject(id: string): Promise<ProjectWithRelations> {
    // Try cache first
    const cached = await cacheService.get<ProjectWithRelations>(`project:${id}:board`);
    if (cached) {
      return cached;
    }

    const project = await projectRepository.findById(id);
    if (!project) {
      throw new Error('Project not found');
    }

    // Cache the result
    await cacheService.set(`project:${id}:board`, project, 60);

    return project;
  }

  async createProject(workspaceId: string, data: CreateProjectDTO) {
    const project = await projectRepository.create({
      ...data,
      workspaceId,
    });

    // Create default columns
    const defaultColumns = [
      { name: 'Todo', position: 0 },
      { name: 'In Progress', position: 1 },
      { name: 'Done', position: 2 },
      { name: 'Blocked', position: 3 },
    ];

    // Create all columns in parallel for better performance
    await Promise.all(
      defaultColumns.map((column) =>
        columnRepository.create({
          name: column.name,
          position: column.position,
          projectId: project.id,
        })
      )
    );

    // Invalidate workspace cache
    await cacheService.deletePattern(`workspace:${workspaceId}:projects`);

    return project;
  }

  async updateProject(id: string, data: UpdateProjectDTO) {
    const project = await projectRepository.update(id, data);
    await cacheService.invalidateProject(id);
    return project;
  }

  async deleteProject(id: string): Promise<void> {
    await projectRepository.delete(id);
    await cacheService.invalidateProject(id);
  }
}

export const projectService = new ProjectService();
