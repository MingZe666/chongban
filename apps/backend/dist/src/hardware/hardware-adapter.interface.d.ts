export interface BindDevicePayload {
    userId: string;
    petId: string;
    deviceCode: string;
}
export interface DeviceBindResult {
    provider: string;
    deviceId: string;
    status: 'bound' | 'failed';
    message?: string;
}
export interface HardwareAdapter {
    readonly providerName: string;
    bindDevice(payload: BindDevicePayload): Promise<DeviceBindResult>;
}
