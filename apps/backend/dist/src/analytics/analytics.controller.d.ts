import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    collect(body: {
        event_name: string;
        event_time?: string;
        pet_id?: string;
        platform?: string;
        app_version?: string;
        channel?: string;
        session_id?: string;
        network_type?: string;
        extra?: Record<string, unknown>;
    }, req: any): {
        accepted: boolean;
        eventName: string;
        receivedAt: string;
    };
}
