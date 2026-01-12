import { Request, Response, NextFunction } from 'express';
import { projectService } from '../services/project.service';
import { CreateProjectDTO, UpdateProjectDTO } from '../types/dto';

export class ProjectController {
  async getProjects(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { workspaceId } = req.query;
      if (!workspaceId || typeof workspaceId !== 'string') {
        res.status(400).json({ success: false, error: { message: 'workspaceId is required' } });
        return;
      }
      const result = await projectService.getProjects(workspaceId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const result = await projectService.getProject(id);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async createProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { workspaceId } = req.body;
      if (!workspaceId) {
        res.status(400).json({ success: false, error: { message: 'workspaceId is required' } });
        return;
      }
      const data: CreateProjectDTO = req.body;
      const result = await projectService.createProject(workspaceId, data);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const data: UpdateProjectDTO = req.body;
      const result = await projectService.updateProject(id, data);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async deleteProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      await projectService.deleteProject(id);
      res.json({ success: true, message: 'Project deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const projectController = new ProjectController();
