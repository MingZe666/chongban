import { Platform } from 'react-native';
import { request } from './http';

const SESSION_ID = `s_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;
const APP_VERSION = '0.0.1';

type TrackParams = {
  token: string;
  eventName: string;
  petId?: string;
  extra?: Record<string, unknown>;
};

export async function trackEvent({ token, eventName, petId, extra }: TrackParams): Promise<void> {
  try {
    await request('/analytics/events', {
      method: 'POST',
      token,
      body: {
        event_name: eventName,
        event_time: new Date().toISOString(),
        pet_id: petId,
        platform: Platform.OS,
        app_version: APP_VERSION,
        channel: 'organic',
        session_id: SESSION_ID,
        network_type: 'unknown',
        extra,
      },
    });
  } catch {
    // 埋点失败不阻塞主流程
  }
}
