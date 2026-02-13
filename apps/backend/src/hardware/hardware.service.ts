import { Injectable, NotFoundException } from '@nestjs/common';
import { MockCloudAdapter } from './mock-cloud.adapter';
import { BindDevicePayload } from './hardware-adapter.interface';

@Injectable()
export class HardwareService {
  private readonly adapters = [new MockCloudAdapter()];

  async bindDevice(provider: string, payload: BindDevicePayload) {
    const adapter = this.adapters.find((item) => item.providerName === provider);
    if (!adapter) {
      throw new NotFoundException(`Unsupported provider: ${provider}`);
    }

    return adapter.bindDevice(payload);
  }
}
