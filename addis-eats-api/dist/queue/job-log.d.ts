import type { Logger } from '@nestjs/common';
import type { Job } from 'bullmq';
export declare function logJobOutcome(logger: Logger, queue: string, outcome: 'completed' | 'failed', job?: Job, err?: Error): void;
