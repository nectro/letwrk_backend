import { aiServiceClient } from '../utils/httpClient';
import { prisma } from '../config/prisma';
import { logger } from '../utils/logger';
import { AIResponseDTO, AIAction } from '../types/dto';
import { chatSessionService } from './chatSession.service';

export interface AIChatRequest {
  userId: string;
  projectId?: string;
  message: string;
  sessionId?: string;
}

class AIOrchestratorService {
  async processChat(request: AIChatRequest): Promise<AIResponseDTO> {
    try {
      // Get or create session
      const sessionId = request.sessionId || await chatSessionService.getOrCreateSession(
        request.userId,
        request.projectId
      );

      // Save user message
      await chatSessionService.saveMessage(sessionId, {
        role: 'user',
        content: request.message,
      });

      // Get context (tasks, context items)
      const context = await this.buildContext(request.projectId);

      // Get recent chat history
      const recentMessages = await chatSessionService.getRecentMessages(sessionId, 10);
      const chatHistory = recentMessages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      // Call AI service
      const aiResponse = await aiServiceClient.post<AIResponseDTO>('/v1/ai/chat', {
        userId: request.userId,
        projectId: request.projectId,
        message: request.message,
        tasks: context.tasks,
        contexts: context.contexts,
        chatHistory,
      });

      // Save assistant message
      await chatSessionService.saveMessage(sessionId, {
        role: 'assistant',
        content: aiResponse.assistantMessage,
        metadata: { actions: aiResponse.actions },
      });

      return aiResponse;
    } catch (error) {
      logger.error('AI orchestrator error', error);
      throw new Error('Failed to process AI chat request');
    }
  }

  private async buildContext(projectId?: string) {
    if (!projectId) {
      return { tasks: [], contexts: [] };
    }

    const [tasks, contexts] = await Promise.all([
      prisma.task.findMany({
        where: { projectId },
        include: { column: true },
        take: 50, // Limit for context
      }),
      prisma.contextItem.findMany({
        where: { projectId },
        take: 20, // Limit for context
      }),
    ]);

    return {
      tasks: tasks.map((task) => ({
        id: task.id,
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        columnName: task.column.name,
      })),
      contexts: contexts.map((ctx) => ({
        id: ctx.id,
        title: ctx.title,
        content: ctx.content.substring(0, 5000), // Limit content length
        type: ctx.type,
      })),
    };
  }

  async processActions(
    projectId: string,
    actions: AIAction[]
  ): Promise<void> {
    // Process AI actions (e.g., create task, update task, etc.)
    // This can be expanded based on AI action types
    logger.info(`Processing ${actions.length} AI actions for project ${projectId}`);
  }
}

export const aiOrchestratorService = new AIOrchestratorService();
