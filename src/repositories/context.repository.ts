import { prisma } from '../config/prisma';
import { ContextItem, Prisma } from '@prisma/client';

export class ContextRepository {
  async findById(id: string): Promise<ContextItem | null> {
    return prisma.contextItem.findUnique({ where: { id } });
  }

  async findByProjectId(projectId: string): Promise<ContextItem[]> {
    return prisma.contextItem.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: {
    title: string;
    content: string;
    type: string;
    projectId: string;
    metadata?: Prisma.InputJsonValue;
  }): Promise<ContextItem> {
    return prisma.contextItem.create({ data });
  }

  async update(id: string, data: {
    title?: string;
    content?: string;
    type?: string;
    metadata?: Prisma.InputJsonValue;
  }): Promise<ContextItem> {
    return prisma.contextItem.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.contextItem.delete({ where: { id } });
  }
}

export const contextRepository = new ContextRepository();
