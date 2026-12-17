import Redis from 'ioredis';
export declare const REDIS = "REDIS";
export declare const redisProvider: {
    provide: string;
    useFactory: () => Redis;
};
