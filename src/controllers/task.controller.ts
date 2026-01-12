import { Request, Response, NextFunction } from 'express';
import { taskService } from '../services/task.service';
import { CreateTaskDTO, UpdateTaskDTO, MoveTaskDTO } from '../types/dto';

export class TaskController {
  async getTasks(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { projectId } = req.params;
      const result = await taskService.getTasks(projectId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const result = await taskService.getTask(id);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async createTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { projectId, columnId } = req.body;
      if (!projectId || !columnId) {
        res.status(400).json({ success: false, error: { message: 'projectId and columnId are required' } });
        return;
      }
      const data: CreateTaskDTO = req.body;
      const result = await taskService.createTask(projectId, columnId, data);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id, projectId } = req.params;
      const data: UpdateTaskDTO = req.body;
      const result = await taskService.updateTask(id, projectId, data);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async moveTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id, projectId } = req.params;
      const data: MoveTaskDTO = req.body;
      await taskService.moveTask(id, projectId, data);
      res.json({ success: true, message: 'Task moved successfully' });
    } catch (error) {
      next(error);
    }
  }

  async deleteTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id, projectId } = req.params;
      await taskService.deleteTask(id, projectId);
      res.json({ success: true, message: 'Task deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const taskController = new TaskController();
