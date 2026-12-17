import type { Queue } from 'bullmq';
export declare class MaintenanceController {
    private readonly queue;
    constructor(queue: Queue);
    enqueueSweep(olderThanMs?: number): Promise<{
        queued: true;
        jobId: string;
    }>;
}
