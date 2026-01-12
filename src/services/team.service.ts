import { teamRepository } from '../repositories/team.repository';
import { InviteMemberDTO } from '../types/dto';
import { WorkspaceMember, Prisma } from '@prisma/client';

type WorkspaceMemberWithUser = Prisma.WorkspaceMemberGetPayload<{
  include: { user: { select: { id: true; email: true; name: true; avatarUrl: true } } };
}>;

export class TeamService {
  async getMembers(workspaceId: string): Promise<WorkspaceMemberWithUser[]> {
    return teamRepository.getWorkspaceMembers(workspaceId);
  }

  async inviteMember(workspaceId: string, data: InviteMemberDTO): Promise<WorkspaceMember> {
    return teamRepository.inviteMember(workspaceId, data.email, data.role);
  }

  async removeMember(workspaceId: string, userId: string): Promise<void> {
    await teamRepository.removeMember(workspaceId, userId);
  }

  async updateMemberRole(workspaceId: string, userId: string, role: string): Promise<WorkspaceMember> {
    return teamRepository.updateMemberRole(workspaceId, userId, role);
  }
}

export const teamService = new TeamService();
