import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async send(userId: string, title: string, content: string) {
    this.logger.log(`[push-placeholder] user=${userId} title=${title} content=${content}`);
  }
}
