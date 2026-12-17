import type { Queue } from 'bullmq';
export declare class MaintenanceScheduler {
    private readonly queue;
    private readonly logger;
    constructor(queue: Queue);
    enqueueWeeklySweep(): Promise<void>;
}
