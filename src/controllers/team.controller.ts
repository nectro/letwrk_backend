import { Request, Response, NextFunction } from 'express';
import { teamService } from '../services/team.service';
import { InviteMemberDTO } from '../types/dto';

export class TeamController {
  async getMembers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { workspaceId } = req.params;
      const result = await teamService.getMembers(workspaceId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async inviteMember(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { workspaceId } = req.params;
      const data: InviteMemberDTO = req.body;
      const result = await teamService.inviteMember(workspaceId, data);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async removeMember(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { workspaceId, userId } = req.params;
      await teamService.removeMember(workspaceId, userId);
      res.json({ success: true, message: 'Member removed successfully' });
    } catch (error) {
      next(error);
    }
  }

  async updateMemberRole(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { workspaceId, userId } = req.params;
      const { role } = req.body;
      const result = await teamService.updateMemberRole(workspaceId, userId, role);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
}

export const teamController = new TeamController();
