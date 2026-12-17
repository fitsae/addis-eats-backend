export declare const STORAGE = "STORAGE";
export declare const KEY_PATTERN: RegExp;
export interface StorageService {
    put(key: string, data: Buffer): Promise<void>;
    delete(key: string): Promise<void>;
}
