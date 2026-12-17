import { type Area } from '../common/pipes/parse-area.pipe';
import { SlowService } from './slow.service';
export declare class ProbeController {
    private readonly slow;
    constructor(slow: SlowService);
    slowRoute(ms: number): Promise<{
        waitedMs: number;
    }>;
    staffOnly(): {
        ok: boolean;
        message: string;
    };
    area(area: Area): {
        area: "bole" | "kirkos" | "yeka" | "arada";
    };
    health(): {
        ok: boolean;
    };
    open(): {
        ok: boolean;
    };
    echo(body: Record<string, unknown>): Record<string, unknown>;
}
