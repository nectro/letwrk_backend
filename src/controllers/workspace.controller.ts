import { Request, Response, NextFunction } from 'express';
import { workspaceService } from '../services/workspace.service';
import { CreateWorkspaceDTO, UpdateWorkspaceDTO } from '../types/dto';

export class WorkspaceController {
  async getWorkspaces(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.userId) {
        res.status(401).json({ success: false, error: { message: 'Not authenticated' } });
        return;
      }
      const result = await workspaceService.getWorkspaces(req.userId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getWorkspace(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const result = await workspaceService.getWorkspace(id);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async createWorkspace(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.userId) {
        res.status(401).json({ success: false, error: { message: 'Not authenticated' } });
        return;
      }
      const data: CreateWorkspaceDTO = req.body;
      const result = await workspaceService.createWorkspace(req.userId, data);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateWorkspace(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const data: UpdateWorkspaceDTO = req.body;
      const result = await workspaceService.updateWorkspace(id, data);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async deleteWorkspace(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      await workspaceService.deleteWorkspace(id);
      res.json({ success: true, message: 'Workspace deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const workspaceController = new WorkspaceController();
