import { getRedisClient } from '../config/redis';
import { env } from '../config/env';
import { prisma } from '../config/prisma';
import { logger } from '../utils/logger';
import { ChatMessageDTO } from '../types/dto';
import { Prisma } from '@prisma/client';

interface CachedMessage {
  role: string;
  content: string;
  timestamp: number;
}

class ChatSessionService {
  private redis = getRedisClient();
  private prefix = env.REDIS_CHAT_PREFIX;
  private maxCachedMessages = 50; // Keep last N messages in Redis

  // Redis: Store recent messages for quick access
  async cacheMessages(sessionId: string, messages: CachedMessage[]): Promise<void> {
    try {
      const key = `${this.prefix}session:${sessionId}:messages`;
      await this.redis.setex(key, 3600, JSON.stringify(messages)); // 1 hour TTL
    } catch (error) {
      logger.error(`Chat session cache error for session: ${sessionId}`, error);
    }
  }

  async getCachedMessages(sessionId: string): Promise<CachedMessage[]> {
    try {
      const key = `${this.prefix}session:${sessionId}:messages`;
      const data = await this.redis.get(key);
      if (!data) return [];
      return JSON.parse(data) as CachedMessage[];
    } catch (error) {
      logger.error(`Chat session get cached messages error for session: ${sessionId}`, error);
      return [];
    }
  }

  async setActiveSession(userId: string, sessionId: string): Promise<void> {
    try {
      const key = `${this.prefix}user:${userId}:activeSession`;
      await this.redis.setex(key, 86400, sessionId); // 24 hours TTL
    } catch (error) {
      logger.error(`Chat session set active error for user: ${userId}`, error);
    }
  }

  async getActiveSession(userId: string): Promise<string | null> {
    try {
      const key = `${this.prefix}user:${userId}:activeSession`;
      return await this.redis.get(key);
    } catch (error) {
      logger.error(`Chat session get active error for user: ${userId}`, error);
      return null;
    }
  }

  // Database: Long-term persistence
  async getOrCreateSession(userId: string, projectId?: string): Promise<string> {
    // Check for active session in Redis first
    let sessionId = await this.getActiveSession(userId);
    if (sessionId) {
      // Verify session exists in DB
      const session = await prisma.chatSession.findUnique({
        where: { id: sessionId },
      });
      if (session) {
        return sessionId;
      }
    }

    // Create new session
    const session = await prisma.chatSession.create({
      data: {
        userId,
        projectId: projectId || null,
        title: null,
      },
    });

    sessionId = session.id;
    await this.setActiveSession(userId, sessionId);
    return sessionId;
  }

  async saveMessage(
    sessionId: string,
    message: ChatMessageDTO
  ): Promise<void> {
    // Save to database
    await prisma.chatMessage.create({
      data: {
        sessionId,
        role: message.role,
        content: message.content,
        metadata: message.metadata ? (message.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
      },
    });

    // Update Redis cache
    const cached = await this.getCachedMessages(sessionId);
    cached.push({
      role: message.role,
      content: message.content,
      timestamp: Date.now(),
    });

    // Keep only last N messages
    const recent = cached.slice(-this.maxCachedMessages);
    await this.cacheMessages(sessionId, recent);
  }

  async getRecentMessages(sessionId: string, limit: number = 20): Promise<CachedMessage[]> {
    // Try Redis first
    const cached = await this.getCachedMessages(sessionId);
    if (cached.length >= limit) {
      return cached.slice(-limit);
    }

    // Fallback to database
    const messages = await prisma.chatMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' },
      take: limit,
    });

    const result: CachedMessage[] = messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
      timestamp: msg.createdAt.getTime(),
    }));

    // Cache the result
    if (result.length > 0) {
      await this.cacheMessages(sessionId, result);
    }

    return result;
  }

  async clearSessionCache(sessionId: string): Promise<void> {
    try {
      await this.redis.del(`${this.prefix}session:${sessionId}:messages`);
    } catch (error) {
      logger.error(`Chat session clear cache error for session: ${sessionId}`, error);
    }
  }
}

export const chatSessionService = new ChatSessionService();
