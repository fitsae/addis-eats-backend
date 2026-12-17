import { WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { SupportService } from './support.service';
export declare class TriageProcessor extends WorkerHost {
    private readonly support;
    private readonly logger;
    constructor(support: SupportService);
    process(job: Job<{
        id: number;
        message: string;
        reqId?: string;
    }>): Promise<void>;
    onCompleted(job: Job): void;
    onFailed(job: Job | undefined, err: Error): void;
}
