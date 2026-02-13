import { BindDevicePayload } from './hardware-adapter.interface';
export declare class HardwareService {
    private readonly adapters;
    bindDevice(provider: string, payload: BindDevicePayload): Promise<import("./hardware-adapter.interface").DeviceBindResult>;
}
