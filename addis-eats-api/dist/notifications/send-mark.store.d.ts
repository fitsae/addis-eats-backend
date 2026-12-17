import Redis from 'ioredis';
export declare const MARK_STORE = "MARK_STORE";
export interface SendMarkStore {
    claim(key: string): Promise<boolean>;
    release(key: string): Promise<void>;
}
export declare class RedisSendMarkStore implements SendMarkStore {
    private readonly redis;
    constructor(redis: Redis);
    claim(key: string): Promise<boolean>;
    release(key: string): Promise<void>;
}
