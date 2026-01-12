import { prisma } from '../config/prisma';
import { Task, Prisma } from '@prisma/client';

type TaskWithRelations = Prisma.TaskGetPayload<{
  include: { column: true; project: true };
}>;

type TaskWithColumn = Prisma.TaskGetPayload<{
  include: { column: true };
}>;

export class TaskRepository {
  async findById(id: string): Promise<TaskWithRelations | null> {
    return prisma.task.findUnique({
      where: { id },
      include: { column: true, project: true },
    });
  }

  async findByProjectId(projectId: string): Promise<TaskWithColumn[]> {
    return prisma.task.findMany({
      where: { projectId },
      include: { column: true },
      orderBy: { position: 'asc' },
    });
  }

  async findByColumnId(columnId: string): Promise<Task[]> {
    return prisma.task.findMany({
      where: { columnId },
      orderBy: { position: 'asc' },
    });
  }

  async create(data: {
    title: string;
    columnId: string;
    projectId: string;
    position: number;
    description?: string;
    priority?: string;
    dueDate?: Date;
  }): Promise<Task> {
    return prisma.task.create({ data });
  }

  async update(id: string, data: {
    title?: string;
    description?: string;
    position?: number;
    priority?: string;
    status?: string;
    dueDate?: Date;
    columnId?: string;
  }): Promise<Task> {
    return prisma.task.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.task.delete({ where: { id } });
  }

  async updatePositions(updates: Array<{ id: string; position: number; columnId?: string }>): Promise<void> {
    await Promise.all(
      updates.map(({ id, position, columnId }) =>
        prisma.task.update({
          where: { id },
          data: { position, ...(columnId && { columnId }) },
        })
      )
    );
  }
}

export const taskRepository = new TaskRepository();
