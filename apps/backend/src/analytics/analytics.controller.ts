import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('events')
  collect(
    @Body()
    body: {
      event_name: string;
      event_time?: string;
      pet_id?: string;
      platform?: string;
      app_version?: string;
      channel?: string;
      session_id?: string;
      network_type?: string;
      extra?: Record<string, unknown>;
    },
    @Request() req: any,
  ) {
    return this.analyticsService.collectEvent({
      event_name: body.event_name,
      event_time: body.event_time || new Date().toISOString(),
      user_id: req.user.userId,
      pet_id: body.pet_id,
      platform: body.platform,
      app_version: body.app_version,
      channel: body.channel,
      session_id: body.session_id,
      network_type: body.network_type,
      extra: body.extra,
    });
  }
}
