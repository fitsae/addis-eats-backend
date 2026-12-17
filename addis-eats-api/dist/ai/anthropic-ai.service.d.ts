import type { AiReply, AiRequest, AiService } from './ai.interface';
export declare class AnthropicAiService implements AiService {
    complete(request: AiRequest): Promise<AiReply>;
}
