import { AiSymptomService } from './ai-symptom.service';
export declare class AiSymptomController {
    private readonly aiSymptomService;
    constructor(aiSymptomService: AiSymptomService);
    start(): {
        version: string;
        nodeId: string;
        question: string;
    };
    answer(body: {
        nodeId: string;
        answer: 'yes' | 'no';
    }): {
        done: boolean;
        nodeId: string;
        question: string;
        result?: undefined;
        disclaimer?: undefined;
    } | {
        done: boolean;
        result: {
            level: "low" | "medium" | "high";
            advice: string;
        };
        disclaimer: string;
        nodeId?: undefined;
        question?: undefined;
    };
}
