import { Request, Response, NextFunction } from 'express';
import { contextService } from '../services/context.service';
import { CreateContextDTO, UpdateContextDTO } from '../types/dto';

export class ContextController {
  async getContexts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { projectId } = req.params;
      const result = await contextService.getContexts(projectId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getContext(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const result = await contextService.getContext(id);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async createContext(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { projectId } = req.params;
      const data: CreateContextDTO = req.body;
      const result = await contextService.createContext(projectId, data);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateContext(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const data: UpdateContextDTO = req.body;
      const result = await contextService.updateContext(id, data);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async deleteContext(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      await contextService.deleteContext(id);
      res.json({ success: true, message: 'Context deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const contextController = new ContextController();
