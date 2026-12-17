"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ImagesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImagesService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const catalog_repository_1 = require("../catalog/catalog.repository");
const storage_interface_1 = require("../storage/storage.interface");
const image_detect_1 = require("./image-detect");
const image_processor_1 = require("./image-processor");
let ImagesService = ImagesService_1 = class ImagesService {
    catalog;
    processor;
    storage;
    logger = new common_1.Logger(ImagesService_1.name);
    constructor(catalog, processor, storage) {
        this.catalog = catalog;
        this.processor = processor;
        this.storage = storage;
    }
    async upload(kind, id, user, input) {
        if ((0, image_detect_1.detectImageType)(input) === null) {
            throw new common_1.UnprocessableEntityException('File content is not a JPEG, PNG or WebP image');
        }
        const target = this.catalog.find(kind, id);
        if (!target) {
            throw new common_1.NotFoundException(`${kind} not found`);
        }
        if (!this.canManage(user, target)) {
            throw new common_1.ForbiddenException('You can only change images for your own restaurant');
        }
        const { main, thumb } = await this.processor.process(input);
        const imageKey = `${(0, node_crypto_1.randomUUID)()}.webp`;
        const thumbKey = `${(0, node_crypto_1.randomUUID)()}.webp`;
        if (!storage_interface_1.KEY_PATTERN.test(imageKey) || !storage_interface_1.KEY_PATTERN.test(thumbKey)) {
            throw new Error('Generated key failed the pattern check');
        }
        await this.storage.put(imageKey, main);
        await this.storage.put(thumbKey, thumb);
        let previous;
        try {
            previous = await this.catalog.setImages(kind, id, { imageKey, thumbKey });
        }
        catch (err) {
            await this.removeFiles([imageKey, thumbKey]);
            throw err;
        }
        await this.removeFiles([previous.imageKey, previous.thumbKey]);
        return { imageKey, thumbKey };
    }
    canManage(user, target) {
        if (user.roles.includes('staff')) {
            return true;
        }
        return (user.roles.includes('restaurant') &&
            user.restaurantId === target.restaurantId);
    }
    async removeFiles(keys) {
        for (const key of keys) {
            if (!key)
                continue;
            try {
                await this.storage.delete(key);
            }
            catch (err) {
                this.logger.warn(`Could not delete stored file ${key}: ${String(err)}`);
            }
        }
    }
};
exports.ImagesService = ImagesService;
exports.ImagesService = ImagesService = ImagesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(storage_interface_1.STORAGE)),
    __metadata("design:paramtypes", [catalog_repository_1.CatalogRepository,
        image_processor_1.ImageProcessor, Object])
], ImagesService);
//# sourceMappingURL=images.service.js.map