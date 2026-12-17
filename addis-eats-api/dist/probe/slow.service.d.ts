import { PinoLogger } from 'nestjs-pino';
export declare class SlowService {
    private readonly logger;
    constructor(logger: PinoLogger);
    wait(ms: number): Promise<{
        waitedMs: number;
    }>;
}
