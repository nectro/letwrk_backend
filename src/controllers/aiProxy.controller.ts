import { Request, Response, NextFunction } from 'express';
import { aiOrchestratorService } from '../services/aiOrchestrator.service';
import { ChatRequestDTO } from '../types/dto';

export class AIProxyController {
  async chat(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.userId) {
        res.status(401).json({ success: false, error: { message: 'Not authenticated' } });
        return;
      }
      const data: ChatRequestDTO = req.body;
      const result = await aiOrchestratorService.processChat({
        userId: req.userId,
        projectId: data.projectId,
        message: data.message,
        sessionId: data.sessionId,
      });
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
}

export const aiProxyController = new AIProxyController();
