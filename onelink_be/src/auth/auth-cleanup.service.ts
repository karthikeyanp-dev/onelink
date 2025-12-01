import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { AuthService } from './auth.service';

@Injectable()
export class AuthCleanupService {
  private readonly logger = new Logger(AuthCleanupService.name);

  constructor(private authService: AuthService) {}

  @Cron(CronExpression.EVERY_HOUR)
  handleTokenCleanup() {
    this.logger.log('Starting token cleanup...');
    this.authService.cleanupExpiredTokens();
    this.logger.log('Token cleanup completed');
  }
}