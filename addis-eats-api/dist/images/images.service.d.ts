import type { AuthUser } from '../auth/jwt.strategy';
import { CatalogRepository, type TargetKind } from '../catalog/catalog.repository';
import { type StorageService } from '../storage/storage.interface';
import { ImageProcessor } from './image-processor';
export declare class ImagesService {
    private readonly catalog;
    private readonly processor;
    private readonly storage;
    private readonly logger;
    constructor(catalog: CatalogRepository, processor: ImageProcessor, storage: StorageService);
    upload(kind: TargetKind, id: number, user: AuthUser, input: Buffer): Promise<{
        imageKey: string;
        thumbKey: string;
    }>;
    private canManage;
    private removeFiles;
}
