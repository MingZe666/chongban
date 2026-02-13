export declare class NotificationsService {
    private readonly logger;
    send(userId: string, title: string, content: string): Promise<void>;
}
