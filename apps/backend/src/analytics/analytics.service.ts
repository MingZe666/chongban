import { Injectable, Logger } from '@nestjs/common';

type AnalyticsEvent = {
  event_name: string;
  event_time: string;
  user_id: string;
  pet_id?: string;
  platform?: string;
  app_version?: string;
  channel?: string;
  session_id?: string;
  network_type?: string;
  extra?: Record<string, unknown>;
};

@Injectable()
export class AnalyticsService {
  private readonly logger = new Logger(AnalyticsService.name);

  collectEvent(event: AnalyticsEvent) {
    this.logger.log(`event=${event.event_name} user=${event.user_id} pet=${event.pet_id || 'N/A'} payload=${JSON.stringify(event)}`);

    return {
      accepted: true,
      eventName: event.event_name,
      receivedAt: new Date().toISOString(),
    };
  }
}
