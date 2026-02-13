import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { HardwareService } from './hardware.service';

@Controller('hardware')
@UseGuards(JwtAuthGuard)
export class HardwareController {
  constructor(private readonly hardwareService: HardwareService) {}

  @Post('bind')
  bind(
    @Request() req: any,
    @Body() body: { provider: string; petId: string; deviceCode: string },
  ) {
    return this.hardwareService.bindDevice(body.provider, {
      userId: req.user.userId,
      petId: body.petId,
      deviceCode: body.deviceCode,
    });
  }
}
