import { BindDevicePayload, DeviceBindResult, HardwareAdapter } from './hardware-adapter.interface';
export declare class MockCloudAdapter implements HardwareAdapter {
    readonly providerName = "mock-cloud";
    bindDevice(payload: BindDevicePayload): Promise<DeviceBindResult>;
}
