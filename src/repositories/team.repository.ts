import { workspaceRepository } from './workspace.repository';
import { userRepository } from './user.repository';
import { WorkspaceMember, Prisma } from '@prisma/client';

type WorkspaceMemberWithUser = Prisma.WorkspaceMemberGetPayload<{
  include: { user: { select: { id: true; email: true; name: true; avatarUrl: true } } };
}>;

export class TeamRepository {
  async getWorkspaceMembers(workspaceId: string): Promise<WorkspaceMemberWithUser[]> {
    return workspaceRepository.getMembers(workspaceId);
  }

  async inviteMember(workspaceId: string, email: string, role: string = 'member'): Promise<WorkspaceMember> {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('User not found');
    }
    return workspaceRepository.addMember(workspaceId, user.id, role);
  }

  async removeMember(workspaceId: string, userId: string): Promise<void> {
    await workspaceRepository.removeMember(workspaceId, userId);
  }

  async updateMemberRole(workspaceId: string, userId: string, role: string): Promise<WorkspaceMember> {
    // Note: Prisma doesn't have updateMany with unique constraint, so we need to delete and recreate
    // Or use a different approach
    await workspaceRepository.removeMember(workspaceId, userId);
    return workspaceRepository.addMember(workspaceId, userId, role);
  }

  async isMember(workspaceId: string, userId: string): Promise<boolean> {
    const member = await workspaceRepository.findMember(workspaceId, userId);
    return member !== null;
  }
}

export const teamRepository = new TeamRepository();
