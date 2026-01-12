import { Request, Response, NextFunction } from 'express';
import { integrationsService } from '../services/integrations.service';

export class IntegrationsController {
  async getIntegrations(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { workspaceId } = req.params;
      const result = await integrationsService.getIntegrations(workspaceId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getIntegration(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const result = await integrationsService.getIntegration(id);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async createIntegration(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { workspaceId } = req.params;
      const data = req.body;
      const result = await integrationsService.createIntegration(workspaceId, data);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateIntegration(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const data = req.body;
      const result = await integrationsService.updateIntegration(id, data);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async deleteIntegration(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      await integrationsService.deleteIntegration(id);
      res.json({ success: true, message: 'Integration deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const integrationsController = new IntegrationsController();
