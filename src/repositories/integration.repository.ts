import { prisma } from '../config/prisma';
import { IntegrationConfig, Prisma } from '@prisma/client';

export class IntegrationRepository {
  async findById(id: string): Promise<IntegrationConfig | null> {
    return prisma.integrationConfig.findUnique({ where: { id } });
  }

  async findByWorkspaceId(workspaceId: string): Promise<IntegrationConfig[]> {
    return prisma.integrationConfig.findMany({
      where: { workspaceId },
    });
  }

  async create(data: {
    type: string;
    name: string;
    config: Prisma.InputJsonValue;
    workspaceId: string;
    enabled?: boolean;
  }): Promise<IntegrationConfig> {
    return prisma.integrationConfig.create({ data });
  }

  async update(id: string, data: {
    name?: string;
    config?: Prisma.InputJsonValue;
    enabled?: boolean;
  }): Promise<IntegrationConfig> {
    return prisma.integrationConfig.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.integrationConfig.delete({ where: { id } });
  }
}

export const integrationRepository = new IntegrationRepository();
