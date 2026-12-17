import type { Queue } from 'bullmq';
import { TriageService } from '../triage/triage.service';
import type { CreateSupportMessageDto } from './dto/create-support-message.dto';
export interface SupportMessage {
    id: number;
    name: string;
    phone: string;
    message: string;
    status: 'PENDING_TRIAGE' | 'CLASSIFIED' | 'FALLBACK';
    category?: string;
    confidence?: number;
    reason?: string;
    createdAt: string;
}
export declare class SupportService {
    private readonly triage;
    private readonly queue;
    private readonly logger;
    private readonly messages;
    private nextId;
    constructor(triage: TriageService, queue: Queue);
    create(dto: CreateSupportMessageDto): {
        id: number;
        status: 'PENDING_TRIAGE';
    };
    find(id: number): SupportMessage | undefined;
    classifyNow(id: number, text: string): Promise<void>;
    requeueOrphans(olderThanMs: number): Promise<number>;
}
