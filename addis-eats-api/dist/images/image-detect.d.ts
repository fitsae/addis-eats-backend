export type DetectedType = 'jpg' | 'png' | 'webp';
export declare function detectImageType(buf: Buffer): DetectedType | null;
