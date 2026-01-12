import { Request, Response, NextFunction } from 'express';
import { columnService } from '../services/column.service';
import { CreateColumnDTO, UpdateColumnDTO } from '../types/dto';

export class ColumnController {
  async getColumns(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { projectId } = req.params;
      const result = await columnService.getColumns(projectId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async createColumn(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { projectId } = req.params;
      const data: CreateColumnDTO = req.body;
      const result = await columnService.createColumn(projectId, data);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateColumn(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id, projectId } = req.params;
      const data: UpdateColumnDTO = req.body;
      const result = await columnService.updateColumn(id, projectId, data);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async deleteColumn(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id, projectId } = req.params;
      await columnService.deleteColumn(id, projectId);
      res.json({ success: true, message: 'Column deleted successfully' });
    } catch (error) {
      next(error);
    }
  }

  async updatePositions(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { projectId } = req.params;
      const { updates } = req.body;
      await columnService.updateColumnPositions(updates, projectId);
      res.json({ success: true, message: 'Column positions updated successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const columnController = new ColumnController();
