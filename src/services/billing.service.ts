import { subscriptionRepository } from '../repositories/subscription.repository';
import { UpdateSubscriptionDTO } from '../types/dto';
import { Prisma } from '@prisma/client';

type SubscriptionWithInvoices = Prisma.SubscriptionGetPayload<{
  include: { invoices: { orderBy: { createdAt: 'desc' } } };
}>;

export class BillingService {
  async getSubscription(userId?: string, workspaceId?: string): Promise<SubscriptionWithInvoices | null> {
    if (userId) {
      return subscriptionRepository.findByUserId(userId);
    }
    if (workspaceId) {
      return subscriptionRepository.findByWorkspaceId(workspaceId);
    }
    return null;
  }

  async updateSubscription(
    id: string,
    data: UpdateSubscriptionDTO
  ) {
    return subscriptionRepository.update(id, { plan: data.plan });
  }

  async getInvoices(subscriptionId: string) {
    const subscription = await subscriptionRepository.findById(subscriptionId);
    return subscription?.invoices || [];
  }
}

export const billingService = new BillingService();
