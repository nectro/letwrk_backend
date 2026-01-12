import { prisma } from '../config/prisma';
import { ChatSession, ChatMessage, Prisma } from '@prisma/client';

export class ChatRepository {
  async findSessionById(id: string): Promise<ChatSession | null> {
    return prisma.chatSession.findUnique({
      where: { id },
      include: { messages: { orderBy: { createdAt: 'asc' } } },
    });
  }

  async findSessionsByUserId(userId: string): Promise<ChatSession[]> {
    return prisma.chatSession.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      include: {
        _count: { select: { messages: true } },
      },
    });
  }

  async createSession(data: {
    userId: string;
    projectId?: string;
    title?: string;
  }): Promise<ChatSession> {
    return prisma.chatSession.create({ data });
  }

  async createMessage(data: {
    sessionId: string;
    role: string;
    content: string;
    metadata?: Prisma.InputJsonValue;
  }): Promise<ChatMessage> {
    return prisma.chatMessage.create({ data });
  }

  async getMessages(sessionId: string, limit?: number): Promise<ChatMessage[]> {
    return prisma.chatMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' },
      take: limit,
    });
  }

  async deleteSession(id: string): Promise<void> {
    await prisma.chatSession.delete({ where: { id } });
  }
}

export const chatRepository = new ChatRepository();
