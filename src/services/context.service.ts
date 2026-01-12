import { contextRepository } from '../repositories/context.repository';
import { CreateContextDTO, UpdateContextDTO } from '../types/dto';
import { Prisma } from '@prisma/client';

export class ContextService {
  async getContexts(projectId: string) {
    return contextRepository.findByProjectId(projectId);
  }

  async getContext(id: string) {
    const context = await contextRepository.findById(id);
    if (!context) {
      throw new Error('Context not found');
    }
    return context;
  }

  async createContext(projectId: string, data: CreateContextDTO) {
    return contextRepository.create({
      ...data,
      projectId,
      metadata: data.metadata ? (data.metadata as Prisma.InputJsonValue) : undefined,
    });
  }

  async updateContext(id: string, data: UpdateContextDTO) {
    return contextRepository.update(id, {
      ...data,
      metadata: data.metadata ? (data.metadata as Prisma.InputJsonValue) : undefined,
    });
  }

  async deleteContext(id: string): Promise<void> {
    await contextRepository.delete(id);
  }
}

export const contextService = new ContextService();
