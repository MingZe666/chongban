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
export declare class AnalyticsService {
    private readonly logger;
    collectEvent(event: AnalyticsEvent): {
        accepted: boolean;
        eventName: string;
        receivedAt: string;
    };
}
export {};
