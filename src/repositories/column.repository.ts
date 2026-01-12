import { prisma } from '../config/prisma';
import { Column, Prisma } from '@prisma/client';

type ColumnWithTasks = Prisma.ColumnGetPayload<{
  include: { tasks: { orderBy: { position: 'asc' } } };
}>;

export class ColumnRepository {
  async findById(id: string): Promise<ColumnWithTasks | null> {
    return prisma.column.findUnique({
      where: { id },
      include: { tasks: { orderBy: { position: 'asc' } } },
    });
  }

  async findByProjectId(projectId: string): Promise<ColumnWithTasks[]> {
    return prisma.column.findMany({
      where: { projectId },
      include: { tasks: { orderBy: { position: 'asc' } } },
      orderBy: { position: 'asc' },
    });
  }

  async create(data: {
    name: string;
    position: number;
    projectId: string;
  }): Promise<Column> {
    return prisma.column.create({ data });
  }

  async update(id: string, data: {
    name?: string;
    position?: number;
  }): Promise<Column> {
    return prisma.column.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.column.delete({ where: { id } });
  }

  async updatePositions(updates: Array<{ id: string; position: number }>): Promise<void> {
    await Promise.all(
      updates.map(({ id, position }) =>
        prisma.column.update({ where: { id }, data: { position } })
      )
    );
  }
}

export const columnRepository = new ColumnRepository();
