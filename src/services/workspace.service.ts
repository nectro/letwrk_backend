import { workspaceRepository } from '../repositories/workspace.repository';
import { cacheService } from './cache.service';
import { CreateWorkspaceDTO, UpdateWorkspaceDTO } from '../types/dto';
import { Workspace, Prisma } from '@prisma/client';

type WorkspaceWithRelations = Prisma.WorkspaceGetPayload<{
  include: {
    owner: { select: { id: true; email: true; name: true } };
    members: {
      include: { user: { select: { id: true; email: true; name: true } } };
    };
  };
}>;

export class WorkspaceService {
  async getWorkspaces(userId: string): Promise<WorkspaceWithRelations[]> {
    return workspaceRepository.findByUserId(userId);
  }

  async getWorkspace(id: string): Promise<Workspace> {
    const workspace = await workspaceRepository.findById(id);
    if (!workspace) {
      throw new Error('Workspace not found');
    }
    return workspace;
  }

  async createWorkspace(userId: string, data: CreateWorkspaceDTO) {
    // Generate slug from name
    const slug = data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    // Ensure unique slug
    let finalSlug = slug;
    let counter = 1;
    while (await workspaceRepository.findBySlug(finalSlug)) {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }

    return workspaceRepository.create({
      name: data.name,
      slug: finalSlug,
      ownerId: userId,
      description: data.description,
    });
  }

  async updateWorkspace(id: string, data: UpdateWorkspaceDTO) {
    return workspaceRepository.update(id, data);
  }

  async deleteWorkspace(id: string): Promise<void> {
    await workspaceRepository.delete(id);
    await cacheService.deletePattern(`workspace:${id}:*`);
  }
}

export const workspaceService = new WorkspaceService();
