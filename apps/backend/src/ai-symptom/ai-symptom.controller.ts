import { Body, Controller, Get, Post } from '@nestjs/common';
import { AiSymptomService } from './ai-symptom.service';

@Controller('ai-symptom')
export class AiSymptomController {
  constructor(private readonly aiSymptomService: AiSymptomService) {}

  @Get('start')
  start() {
    return this.aiSymptomService.getFirstQuestion();
  }

  @Post('answer')
  answer(@Body() body: { nodeId: string; answer: 'yes' | 'no' }) {
    return this.aiSymptomService.answer(body.nodeId, body.answer);
  }
}
