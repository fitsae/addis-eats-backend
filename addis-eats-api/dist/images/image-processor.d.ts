export declare class ImageProcessor {
    process(input: Buffer): Promise<{
        main: Buffer;
        thumb: Buffer;
    }>;
}
