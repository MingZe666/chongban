import {
  BindDevicePayload,
  DeviceBindResult,
  HardwareAdapter,
} from './hardware-adapter.interface';

export class MockCloudAdapter implements HardwareAdapter {
  readonly providerName = 'mock-cloud';

  async bindDevice(payload: BindDevicePayload): Promise<DeviceBindResult> {
    return {
      provider: this.providerName,
      deviceId: `mock-${payload.deviceCode}`,
      status: 'bound',
      message: 'Device successfully bound through mock cloud API',
    };
  }
}
