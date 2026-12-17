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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImagesController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const image_target_guard_1 = require("./guards/image-target.guard");
const image_target_decorator_1 = require("./image-target.decorator");
const images_service_1 = require("./images.service");
const IMAGE_MAX_BYTES = 2 * 1024 * 1024;
const imageFile = () => new common_1.ParseFilePipeBuilder()
    .addFileTypeValidator({ fileType: /^image\/(jpeg|png|webp)$/ })
    .addMaxSizeValidator({ maxSize: IMAGE_MAX_BYTES })
    .build({
    errorHttpStatusCode: common_1.HttpStatus.UNPROCESSABLE_ENTITY,
    fileIsRequired: true,
});
const uploadInterceptor = (0, platform_express_1.FileInterceptor)('file', {
    limits: { fileSize: IMAGE_MAX_BYTES },
});
const fileBody = {
    schema: {
        type: 'object',
        properties: { file: { type: 'string', format: 'binary' } },
        required: ['file'],
    },
};
let ImagesController = class ImagesController {
    images;
    constructor(images) {
        this.images = images;
    }
    restaurantImage(id, req, file) {
        return this.images.upload('restaurant', id, req.user, file.buffer);
    }
    dishImage(id, req, file) {
        return this.images.upload('dish', id, req.user, file.buffer);
    }
};
exports.ImagesController = ImagesController;
__decorate([
    (0, roles_decorator_1.Roles)('restaurant', 'staff'),
    (0, image_target_decorator_1.ImageTarget)('restaurant'),
    (0, common_1.UseGuards)(image_target_guard_1.ImageTargetGuard),
    (0, common_1.UseInterceptors)(uploadInterceptor),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload an image for a restaurant (2 MB, JPEG, PNG or WebP)',
        description: 'The bytes are re-decoded and re-encoded; the client filename and mimetype are never trusted. Authorization runs before file validation.',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)(fileBody),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: Number,
        example: 1,
        description: 'Restaurant id.',
    }),
    (0, swagger_1.ApiCreatedResponse)({
        type: api_models_dto_1.ImageUploadResponseDto,
        description: 'Stored as a 1200x800 image and a 320x240 thumbnail.',
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'No file sent.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Restaurant owner of a different restaurant.',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Restaurant does not exist.',
    }),
    (0, swagger_1.ApiPayloadTooLargeResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'File larger than 2 MB.',
    }),
    (0, swagger_1.ApiUnprocessableEntityResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'File is not an image, or cannot be decoded.',
    }),
    (0, common_1.Post)('restaurants/:id/image'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.UploadedFile)(imageFile())),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", void 0)
], ImagesController.prototype, "restaurantImage", null);
__decorate([
    (0, roles_decorator_1.Roles)('restaurant', 'staff'),
    (0, image_target_decorator_1.ImageTarget)('dish'),
    (0, common_1.UseGuards)(image_target_guard_1.ImageTargetGuard),
    (0, common_1.UseInterceptors)(uploadInterceptor),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload an image for a dish (2 MB, JPEG, PNG or WebP)',
        description: 'The bytes are re-decoded and re-encoded; the client filename and mimetype are never trusted. Authorization runs before file validation.',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)(fileBody),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1, description: 'Dish id.' }),
    (0, swagger_1.ApiCreatedResponse)({
        type: api_models_dto_1.ImageUploadResponseDto,
        description: 'Stored as a 1200x800 image and a 320x240 thumbnail.',
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'No file sent.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Dish belongs to a different restaurant.',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Dish does not exist.',
    }),
    (0, swagger_1.ApiPayloadTooLargeResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'File larger than 2 MB.',
    }),
    (0, swagger_1.ApiUnprocessableEntityResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'File is not an image, or cannot be decoded.',
    }),
    (0, common_1.Post)('dishes/:id/image'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.UploadedFile)(imageFile())),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", void 0)
], ImagesController.prototype, "dishImage", null);
exports.ImagesController = ImagesController = __decorate([
    (0, swagger_1.ApiTags)('images'),
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [images_service_1.ImagesService])
], ImagesController);
//# sourceMappingURL=images.controller.js.map