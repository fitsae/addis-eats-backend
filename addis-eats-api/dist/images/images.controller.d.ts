import type { Request } from 'express';
import type { AuthUser } from '../auth/jwt.strategy';
import { ImagesService } from './images.service';
interface UploadedImage {
    buffer: Buffer;
}
export declare class ImagesController {
    private readonly images;
    constructor(images: ImagesService);
    restaurantImage(id: number, req: Request & {
        user: AuthUser;
    }, file: UploadedImage): Promise<{
        imageKey: string;
        thumbKey: string;
    }>;
    dishImage(id: number, req: Request & {
        user: AuthUser;
    }, file: UploadedImage): Promise<{
        imageKey: string;
        thumbKey: string;
    }>;
}
export {};
