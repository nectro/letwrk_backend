import { Request, Response, NextFunction } from 'express';
import { billingService } from '../services/billing.service';
import { UpdateSubscriptionDTO } from '../types/dto';

export class BillingController {
  async getSubscription(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { userId, workspaceId } = req.query;
      const result = await billingService.getSubscription(
        userId as string | undefined,
        workspaceId as string | undefined
      );
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateSubscription(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const data: UpdateSubscriptionDTO = req.body;
      const result = await billingService.updateSubscription(id, data);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getInvoices(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { subscriptionId } = req.params;
      const result = await billingService.getInvoices(subscriptionId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
}

export const billingController = new BillingController();
