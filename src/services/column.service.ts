import { columnRepository } from '../repositories/column.repository';
import { cacheService } from './cache.service';
import { CreateColumnDTO, UpdateColumnDTO } from '../types/dto';
import { Prisma } from '@prisma/client';

type ColumnWithTasks = Prisma.ColumnGetPayload<{
  include: { tasks: { orderBy: { position: 'asc' } } };
}>;

export class ColumnService {
  async getColumns(projectId: string): Promise<ColumnWithTasks[]> {
    // Try cache first
    const cached = await cacheService.get<ColumnWithTasks[]>(`project:${projectId}:columns`);
    if (cached) {
      return cached;
    }

    const columns = await columnRepository.findByProjectId(projectId);
    await cacheService.set(`project:${projectId}:columns`, columns, 60);
    return columns;
  }

  async createColumn(projectId: string, data: CreateColumnDTO) {
    const column = await columnRepository.create({
      ...data,
      projectId,
    });
    await cacheService.invalidateProject(projectId);
    return column;
  }

  async updateColumn(id: string, projectId: string, data: UpdateColumnDTO) {
    const column = await columnRepository.update(id, data);
    await cacheService.invalidateProject(projectId);
    return column;
  }

  async deleteColumn(id: string, projectId: string): Promise<void> {
    await columnRepository.delete(id);
    await cacheService.invalidateProject(projectId);
  }

  async updateColumnPositions(updates: Array<{ id: string; position: number }>, projectId: string) {
    await columnRepository.updatePositions(updates);
    await cacheService.invalidateProject(projectId);
  }
}

export const columnService = new ColumnService();
