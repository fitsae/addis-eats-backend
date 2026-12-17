import type { AiReply, AiRequest, AiService } from './ai.interface';
export declare function fakeCategory(text: string): string;
export declare class FakeAiService implements AiService {
    complete(request: AiRequest): Promise<AiReply>;
}
