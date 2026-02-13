import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { SmartFeedingController } from './smart-feeding.controller';
import { SmartFeedingService } from './smart-feeding.service';

@Module({
  imports: [PrismaModule],
  controllers: [SmartFeedingController],
  providers: [SmartFeedingService],
})
export class SmartFeedingModule {}
