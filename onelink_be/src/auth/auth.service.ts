import { Injectable, UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { RegisterDto, LoginDto, AuthResponseDto, UserResponseDto } from './dto';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  private readonly refreshTokens = new Map<string, { userId: string; expiresAt: Date }>();
  private readonly passwordResetTokens = new Map<string, { userId: string; expiresAt: Date }>();
  private readonly emailVerificationTokens = new Map<string, { userId: string; expiresAt: Date }>();

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
    const user = await this.usersService.create({
      email: registerDto.email,
      username: registerDto.username,
      password: registerDto.password,
      displayName: registerDto.displayName,
    });

    // Generate email verification token
    const verificationToken = this.generateSecureToken();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    this.emailVerificationTokens.set(verificationToken, {
      userId: user.id,
      expiresAt,
    });

    // TODO: Send verification email
    console.log(`Email verification token for ${user.email}: ${verificationToken}`);

    const tokens = await this.generateTokens(user);
    return {
      ...tokens,
      user: new UserResponseDto(user),
    };
  }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = await this.generateTokens(user);
    return {
      ...tokens,
      user: new UserResponseDto(user),
    };
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      return null;
    }

    const isPasswordValid = await this.usersService.validatePassword(user, password);
    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  async refreshToken(refreshToken: string): Promise<AuthResponseDto> {
    const tokenData = this.refreshTokens.get(refreshToken);
    if (!tokenData || tokenData.expiresAt < new Date()) {
      this.refreshTokens.delete(refreshToken);
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const user = await this.usersService.findById(tokenData.userId);
    if (!user) {
      this.refreshTokens.delete(refreshToken);
      throw new UnauthorizedException('User not found');
    }

    // Remove old refresh token
    this.refreshTokens.delete(refreshToken);

    const tokens = await this.generateTokens(user);
    return {
      ...tokens,
      user: new UserResponseDto(user),
    };
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      // Don't reveal if email exists or not
      return { message: 'If the email exists, a password reset link has been sent.' };
    }

    const resetToken = this.generateSecureToken();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    this.passwordResetTokens.set(resetToken, {
      userId: user.id,
      expiresAt,
    });

    // TODO: Send password reset email
    console.log(`Password reset token for ${user.email}: ${resetToken}`);

    return { message: 'If the email exists, a password reset link has been sent.' };
  }

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    const tokenData = this.passwordResetTokens.get(token);
    if (!tokenData || tokenData.expiresAt < new Date()) {
      this.passwordResetTokens.delete(token);
      throw new BadRequestException('Invalid or expired reset token');
    }

    await this.usersService.updatePassword(tokenData.userId, newPassword);
    this.passwordResetTokens.delete(token);

    return { message: 'Password has been reset successfully.' };
  }

  async verifyEmail(token: string): Promise<{ message: string }> {
    const tokenData = this.emailVerificationTokens.get(token);
    if (!tokenData || tokenData.expiresAt < new Date()) {
      this.emailVerificationTokens.delete(token);
      throw new BadRequestException('Invalid or expired verification token');
    }

    await this.usersService.verifyEmail(tokenData.userId);
    this.emailVerificationTokens.delete(token);

    return { message: 'Email has been verified successfully.' };
  }

  async logout(refreshToken: string): Promise<{ message: string }> {
    this.refreshTokens.delete(refreshToken);
    return { message: 'Logged out successfully.' };
  }

  private async generateTokens(user: User): Promise<{ accessToken: string; refreshToken: string }> {
    const payload = {
      sub: user.id,
      email: user.email,
      username: user.username,
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: this.configService.get('JWT_EXPIRES_IN') || '15m',
    });

    const refreshToken = this.generateSecureToken();
    const refreshTokenExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    
    this.refreshTokens.set(refreshToken, {
      userId: user.id,
      expiresAt: refreshTokenExpiresAt,
    });

    return { accessToken, refreshToken };
  }

  private generateSecureToken(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  // Cleanup expired tokens (should be called periodically)
  cleanupExpiredTokens(): void {
    const now = new Date();
    
    // Cleanup refresh tokens
    for (const [token, data] of this.refreshTokens.entries()) {
      if (data.expiresAt < now) {
        this.refreshTokens.delete(token);
      }
    }

    // Cleanup password reset tokens
    for (const [token, data] of this.passwordResetTokens.entries()) {
      if (data.expiresAt < now) {
        this.passwordResetTokens.delete(token);
      }
    }

    // Cleanup email verification tokens
    for (const [token, data] of this.emailVerificationTokens.entries()) {
      if (data.expiresAt < now) {
        this.emailVerificationTokens.delete(token);
      }
    }
  }
}