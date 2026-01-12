import { prisma } from '../config/prisma';
import { Subscription, Invoice, Prisma } from '@prisma/client';

type SubscriptionWithInvoices = Prisma.SubscriptionGetPayload<{
  include: { invoices: { orderBy: { createdAt: 'desc' } } };
}>;

export class SubscriptionRepository {
  async findById(id: string): Promise<SubscriptionWithInvoices | null> {
    return prisma.subscription.findUnique({
      where: { id },
      include: { invoices: { orderBy: { createdAt: 'desc' } } },
    });
  }

  async findByUserId(userId: string): Promise<SubscriptionWithInvoices | null> {
    return prisma.subscription.findFirst({
      where: { userId },
      include: { invoices: { orderBy: { createdAt: 'desc' } } },
    });
  }

  async findByWorkspaceId(workspaceId: string): Promise<SubscriptionWithInvoices | null> {
    return prisma.subscription.findFirst({
      where: { workspaceId },
      include: { invoices: { orderBy: { createdAt: 'desc' } } },
    });
  }

  async create(data: {
    userId?: string;
    workspaceId?: string;
    plan: string;
    status?: string;
  }): Promise<Subscription> {
    return prisma.subscription.create({ data });
  }

  async update(id: string, data: {
    plan?: string;
    status?: string;
    currentPeriodStart?: Date;
    currentPeriodEnd?: Date;
    cancelAtPeriodEnd?: boolean;
  }): Promise<Subscription> {
    return prisma.subscription.update({ where: { id }, data });
  }

  async createInvoice(data: {
    subscriptionId: string;
    amount: number;
    currency?: string;
    status: string;
    externalId?: string;
  }): Promise<Invoice> {
    return prisma.invoice.create({ data });
  }
}

export const subscriptionRepository = new SubscriptionRepository();
