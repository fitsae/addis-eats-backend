"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageProcessor = void 0;
const common_1 = require("@nestjs/common");
const sharp_1 = __importDefault(require("sharp"));
let ImageProcessor = class ImageProcessor {
    async process(input) {
        try {
            const base = (0, sharp_1.default)(input, { failOn: 'error' }).rotate();
            const main = await base
                .clone()
                .resize(1200, 800, { fit: 'cover' })
                .webp({ quality: 82 })
                .toBuffer();
            const thumb = await base
                .clone()
                .resize(320, 240, { fit: 'cover' })
                .webp({ quality: 75 })
                .toBuffer();
            return { main, thumb };
        }
        catch {
            throw new common_1.UnprocessableEntityException('Image could not be decoded');
        }
    }
};
exports.ImageProcessor = ImageProcessor;
exports.ImageProcessor = ImageProcessor = __decorate([
    (0, common_1.Injectable)()
], ImageProcessor);
//# sourceMappingURL=image-processor.js.map