import { integrationRepository } from '../repositories/integration.repository';
import { Prisma } from '@prisma/client';

export class IntegrationsService {
  async getIntegrations(workspaceId: string) {
    return integrationRepository.findByWorkspaceId(workspaceId);
  }

  async getIntegration(id: string) {
    const integration = await integrationRepository.findById(id);
    if (!integration) {
      throw new Error('Integration not found');
    }
    return integration;
  }

  async createIntegration(workspaceId: string, data: {
    type: string;
    name: string;
    config: unknown;
  }) {
    return integrationRepository.create({
      ...data,
      workspaceId,
      config: data.config as Prisma.InputJsonValue,
    });
  }

  async updateIntegration(id: string, data: {
    name?: string;
    config?: unknown;
    enabled?: boolean;
  }) {
    return integrationRepository.update(id, {
      ...data,
      config: data.config ? (data.config as Prisma.InputJsonValue) : undefined,
    });
  }

  async deleteIntegration(id: string): Promise<void> {
    await integrationRepository.delete(id);
  }
}

export const integrationsService = new IntegrationsService();
