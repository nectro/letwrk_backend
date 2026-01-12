import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/user.service';
import { UpdateUserDTO, ChangePasswordDTO } from '../types/dto';

export class UserController {
  async getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.userId) {
        res.status(401).json({ success: false, error: { message: 'Not authenticated' } });
        return;
      }
      const result = await userService.getProfile(req.userId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.userId) {
        res.status(401).json({ success: false, error: { message: 'Not authenticated' } });
        return;
      }
      const data: UpdateUserDTO = req.body;
      const result = await userService.updateProfile(req.userId, data);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async changePassword(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.userId) {
        res.status(401).json({ success: false, error: { message: 'Not authenticated' } });
        return;
      }
      const data: ChangePasswordDTO = req.body;
      await userService.changePassword(req.userId, data);
      res.json({ success: true, message: 'Password updated successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
