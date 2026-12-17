import { type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
export declare class EventLoopLagService implements OnModuleInit, OnModuleDestroy {
    private readonly logger;
    private readonly histogram;
    private timer?;
    onModuleInit(): void;
    onModuleDestroy(): void;
}
