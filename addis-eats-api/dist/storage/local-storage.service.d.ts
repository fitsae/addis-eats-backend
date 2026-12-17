import { OnModuleInit } from '@nestjs/common';
import { type StorageService } from './storage.interface';
export declare class LocalStorageService implements StorageService, OnModuleInit {
    private readonly root;
    onModuleInit(): Promise<void>;
    put(key: string, data: Buffer): Promise<void>;
    delete(key: string): Promise<void>;
    private resolveSafe;
}
