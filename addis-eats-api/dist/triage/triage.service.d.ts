import { type AiService } from '../ai/ai.interface';
import { type Category } from './triage-result.dto';
export interface Verdict {
    status: 'classified' | 'fallback';
    category: Category;
    confidence: number;
    reason?: string;
}
export interface TriageOutcome extends Verdict {
    latencyMs: number;
    inputTokens: number;
    outputTokens: number;
}
export declare class TriageService {
    private readonly ai;
    private readonly prompt;
    private readonly logger;
    constructor(ai: AiService, prompt: string);
    classify(message: string): Promise<TriageOutcome>;
    private parse;
}
