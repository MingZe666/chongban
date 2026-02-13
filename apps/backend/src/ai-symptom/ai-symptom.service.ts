import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import { join } from 'path';

type SymptomNode = {
  id: string;
  question: string;
  yes: string;
  no: string;
};

type SymptomResult = {
  level: 'low' | 'medium' | 'high';
  advice: string;
};

@Injectable()
export class AiSymptomService {
  private readonly kb: {
    version: string;
    nodes: SymptomNode[];
    results: Record<string, SymptomResult>;
  };

  constructor() {
    const kbPath = join(process.cwd(), 'src', 'ai-symptom', 'knowledge-base.json');
    const raw = fs.readFileSync(kbPath, 'utf-8');
    this.kb = JSON.parse(raw);
  }

  getFirstQuestion() {
    const start = this.kb.nodes.find((node) => node.id === 'start');
    if (!start) throw new NotFoundException('Symptom tree start node not found');
    return {
      version: this.kb.version,
      nodeId: start.id,
      question: start.question,
    };
  }

  answer(nodeId: string, answer: 'yes' | 'no') {
    const node = this.kb.nodes.find((item) => item.id === nodeId);
    if (!node) throw new NotFoundException('Node not found');

    const next = answer === 'yes' ? node.yes : node.no;
    const nextNode = this.kb.nodes.find((item) => item.id === next);
    if (nextNode) {
      return {
        done: false,
        nodeId: nextNode.id,
        question: nextNode.question,
      };
    }

    const result = this.kb.results[next];
    if (!result) throw new NotFoundException('Result not found');

    return {
      done: true,
      result,
      disclaimer: '仅供参考，不能替代兽医诊断。',
    };
  }
}
