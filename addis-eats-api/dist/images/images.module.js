"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImagesModule = void 0;
const common_1 = require("@nestjs/common");
const catalog_module_1 = require("../catalog/catalog.module");
const local_storage_service_1 = require("../storage/local-storage.service");
const storage_interface_1 = require("../storage/storage.interface");
const image_processor_1 = require("./image-processor");
const images_controller_1 = require("./images.controller");
const images_service_1 = require("./images.service");
const image_target_guard_1 = require("./guards/image-target.guard");
let ImagesModule = class ImagesModule {
};
exports.ImagesModule = ImagesModule;
exports.ImagesModule = ImagesModule = __decorate([
    (0, common_1.Module)({
        imports: [catalog_module_1.CatalogModule],
        controllers: [images_controller_1.ImagesController],
        providers: [
            images_service_1.ImagesService,
            image_processor_1.ImageProcessor,
            image_target_guard_1.ImageTargetGuard,
            local_storage_service_1.LocalStorageService,
            { provide: storage_interface_1.STORAGE, useExisting: local_storage_service_1.LocalStorageService },
        ],
    })
], ImagesModule);
//# sourceMappingURL=images.module.js.map