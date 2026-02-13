import { Module } from '@nestjs/common';
import { AiSymptomController } from './ai-symptom.controller';
import { AiSymptomService } from './ai-symptom.service';

@Module({
  controllers: [AiSymptomController],
  providers: [AiSymptomService],
})
export class AiSymptomModule {}
