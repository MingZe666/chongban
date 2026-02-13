type SymptomResult = {
    level: 'low' | 'medium' | 'high';
    advice: string;
};
export declare class AiSymptomService {
    private readonly kb;
    constructor();
    getFirstQuestion(): {
        version: string;
        nodeId: string;
        question: string;
    };
    answer(nodeId: string, answer: 'yes' | 'no'): {
        done: boolean;
        nodeId: string;
        question: string;
        result?: undefined;
        disclaimer?: undefined;
    } | {
        done: boolean;
        result: SymptomResult;
        disclaimer: string;
        nodeId?: undefined;
        question?: undefined;
    };
}
export {};
