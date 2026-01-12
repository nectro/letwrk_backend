import { taskRepository } from '../repositories/task.repository';
import { cacheService } from './cache.service';
import { CreateTaskDTO, UpdateTaskDTO, MoveTaskDTO } from '../types/dto';
import { Prisma } from '@prisma/client';

type TaskWithColumn = Prisma.TaskGetPayload<{
  include: { column: true };
}>;

type TaskWithRelations = Prisma.TaskGetPayload<{
  include: { column: true; project: true };
}>;

export class TaskService {
  async getTasks(projectId: string): Promise<TaskWithColumn[]> {
    // Try cache first
    const cached = await cacheService.get<TaskWithColumn[]>(`project:${projectId}:tasks`);
    if (cached) {
      return cached;
    }

    const tasks = await taskRepository.findByProjectId(projectId);
    await cacheService.set(`project:${projectId}:tasks`, tasks, 60);
    return tasks;
  }

  async getTask(id: string): Promise<TaskWithRelations | null> {
    return taskRepository.findById(id);
  }

  async createTask(projectId: string, columnId: string, data: CreateTaskDTO) {
    const task = await taskRepository.create({
      ...data,
      projectId,
      columnId,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    });
    await cacheService.invalidateProject(projectId);
    return task;
  }

  async updateTask(id: string, projectId: string, data: UpdateTaskDTO) {
    const updateData: any = { ...data };
    if (data.dueDate) {
      updateData.dueDate = new Date(data.dueDate);
    }

    const task = await taskRepository.update(id, updateData);
    await cacheService.invalidateProject(projectId);
    return task;
  }

  async moveTask(id: string, projectId: string, data: MoveTaskDTO) {
    await taskRepository.update(id, {
      columnId: data.columnId,
      position: data.position,
    });
    await cacheService.invalidateProject(projectId);
  }

  async deleteTask(id: string, projectId: string): Promise<void> {
    await taskRepository.delete(id);
    await cacheService.invalidateProject(projectId);
  }
}

export const taskService = new TaskService();
