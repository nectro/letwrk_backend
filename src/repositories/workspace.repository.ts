import { prisma } from '../config/prisma';
import { Workspace, WorkspaceMember, Prisma } from '@prisma/client';

type WorkspaceWithRelations = Prisma.WorkspaceGetPayload<{
  include: {
    owner: { select: { id: true; email: true; name: true } };
    members: {
      include: { user: { select: { id: true; email: true; name: true } } };
    };
  };
}>;

type WorkspaceMemberWithUser = Prisma.WorkspaceMemberGetPayload<{
  include: { user: { select: { id: true; email: true; name: true; avatarUrl: true } } };
}>;

export class WorkspaceRepository {
  async findById(id: string): Promise<Workspace | null> {
    return prisma.workspace.findUnique({ where: { id } });
  }

  async findBySlug(slug: string): Promise<Workspace | null> {
    return prisma.workspace.findUnique({ where: { slug } });
  }

  async findByUserId(userId: string): Promise<WorkspaceWithRelations[]> {
    return prisma.workspace.findMany({
      where: {
        OR: [
          { ownerId: userId },
          { members: { some: { userId } } },
        ],
      },
      include: {
        owner: { select: { id: true, email: true, name: true } },
        members: {
          include: { user: { select: { id: true, email: true, name: true } } },
        },
      },
    });
  }

  async create(data: {
    name: string;
    slug: string;
    ownerId: string;
    description?: string;
  }): Promise<Workspace> {
    return prisma.workspace.create({
      data: {
        ...data,
        members: {
          create: {
            userId: data.ownerId,
            role: 'owner',
          },
        },
      },
    });
  }

  async update(id: string, data: {
    name?: string;
    description?: string;
  }): Promise<Workspace> {
    return prisma.workspace.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.workspace.delete({ where: { id } });
  }

  async addMember(workspaceId: string, userId: string, role: string = 'member'): Promise<WorkspaceMember> {
    return prisma.workspaceMember.create({
      data: { workspaceId, userId, role },
    });
  }

  async removeMember(workspaceId: string, userId: string): Promise<void> {
    await prisma.workspaceMember.deleteMany({
      where: { workspaceId, userId },
    });
  }

  async findMember(workspaceId: string, userId: string): Promise<WorkspaceMember | null> {
    return prisma.workspaceMember.findUnique({
      where: {
        userId_workspaceId: { userId, workspaceId },
      },
    });
  }

  async getMembers(workspaceId: string): Promise<WorkspaceMemberWithUser[]> {
    return prisma.workspaceMember.findMany({
      where: { workspaceId },
      include: { user: { select: { id: true, email: true, name: true, avatarUrl: true } } },
    });
  }
}

export const workspaceRepository = new WorkspaceRepository();
