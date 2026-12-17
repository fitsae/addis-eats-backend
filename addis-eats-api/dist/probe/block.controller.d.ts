export declare class BlockController {
    block(ms: number): {
        blockedMs: number;
    };
    offload(ms: number): Promise<{
        spunMs: number;
    }>;
}
