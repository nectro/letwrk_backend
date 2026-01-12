import { prisma } from '../config/prisma';
import { Project, Prisma } from '@prisma/client';

type ProjectWithRelations = Prisma.ProjectGetPayload<{
  include: {
    columns: { orderBy: { position: 'asc' } };
    workspace: true;
  };
}>;

export class ProjectRepository {
  async findById(id: string): Promise<ProjectWithRelations | null> {
    return prisma.project.findUnique({
      where: { id },
      include: {
        columns: { orderBy: { position: 'asc' } },
        workspace: true,
      },
    });
  }

  async findByWorkspaceId(workspaceId: string): Promise<Project[]> {
    return prisma.project.findMany({
      where: { workspaceId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: {
    name: string;
    workspaceId: string;
    description?: string;
    color?: string;
  }): Promise<Project> {
    return prisma.project.create({ data });
  }

  async update(id: string, data: {
    name?: string;
    description?: string;
    color?: string;
  }): Promise<Project> {
    return prisma.project.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.project.delete({ where: { id } });
  }
}

export const projectRepository = new ProjectRepository();
