import { userRepository } from '../repositories/user.repository';
import { hashPassword, comparePassword } from '../utils/password';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt';
import { prisma } from '../config/prisma';
import { RegisterDTO, LoginDTO, AuthResponseDTO } from '../types/dto';

export class AuthService {
  async register(data: RegisterDTO): Promise<AuthResponseDTO> {
    // Check if user exists
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const passwordHash = await hashPassword(data.password);

    // Create user
    const user = await userRepository.create({
      email: data.email,
      passwordHash,
      name: data.name,
    });

    // Generate tokens
    const accessToken = generateAccessToken({ userId: user.id, email: user.email });
    const refreshToken = generateRefreshToken({ userId: user.id, email: user.email });

    // Save refresh token
    await prisma.userToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        type: 'refresh',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      accessToken,
      refreshToken,
    };
  }

  async login(data: LoginDTO): Promise<AuthResponseDTO> {
    // Find user
    const user = await userRepository.findByEmail(data.email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isValid = await comparePassword(data.password, user.passwordHash);
    if (!isValid) {
      throw new Error('Invalid email or password');
    }

    // Generate tokens
    const accessToken = generateAccessToken({ userId: user.id, email: user.email });
    const refreshToken = generateRefreshToken({ userId: user.id, email: user.email });

    // Save refresh token
    await prisma.userToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        type: 'refresh',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(token: string): Promise<{ accessToken: string }> {
    // Verify token exists in DB
    const userToken = await prisma.userToken.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!userToken || userToken.expiresAt < new Date()) {
      throw new Error('Invalid or expired refresh token');
    }

    // Generate new access token
    const accessToken = generateAccessToken({
      userId: userToken.user.id,
      email: userToken.user.email,
    });

    return { accessToken };
  }

  async logout(token: string): Promise<void> {
    await prisma.userToken.deleteMany({
      where: { token },
    });
  }
}

export const authService = new AuthService();
