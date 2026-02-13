import { HardwareService } from './hardware.service';
export declare class HardwareController {
    private readonly hardwareService;
    constructor(hardwareService: HardwareService);
    bind(req: any, body: {
        provider: string;
        petId: string;
        deviceCode: string;
    }): Promise<import("./hardware-adapter.interface").DeviceBindResult>;
}
