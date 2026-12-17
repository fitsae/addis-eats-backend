import { WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { SupportService } from '../support/support.service';
export declare class MaintenanceProcessor extends WorkerHost {
    private readonly support;
    private readonly logger;
    constructor(support: SupportService);
    process(job: Job<{
        olderThanMs: number;
    }>): Promise<{
        requeued: number;
    }>;
    onCompleted(job: Job): void;
    onFailed(job: Job | undefined, err: Error): void;
}
