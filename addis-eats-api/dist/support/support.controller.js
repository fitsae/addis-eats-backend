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
exports.SupportController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const public_decorator_1 = require("../auth/public.decorator");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const create_support_message_dto_1 = require("./dto/create-support-message.dto");
const support_service_1 = require("./support.service");
let SupportController = class SupportController {
    support;
    constructor(support) {
        this.support = support;
    }
    create(dto) {
        return this.support.create(dto);
    }
    find(id) {
        const message = this.support.find(id);
        if (!message) {
            throw new common_1.NotFoundException('Support message not found');
        }
        return message;
    }
};
exports.SupportController = SupportController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Submit a support message (classified in the background)',
    }),
    (0, swagger_1.ApiCreatedResponse)({
        type: api_models_dto_1.SupportMessageAcceptedDto,
        description: 'Stored. Category arrives later.',
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Validation failed.',
    }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_support_message_dto_1.CreateSupportMessageDto]),
    __metadata("design:returntype", Object)
], SupportController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, roles_decorator_1.Roles)('staff'),
    (0, swagger_1.ApiOperation)({
        summary: 'Read a support message and its classification (staff)',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: Number,
        example: 1,
        description: 'Support message id.',
    }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.SupportMessageDto, description: 'The message.' }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({ type: api_models_dto_1.ErrorResponseDto, description: 'Not staff.' }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Message does not exist.',
    }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Object)
], SupportController.prototype, "find", null);
exports.SupportController = SupportController = __decorate([
    (0, swagger_1.ApiTags)('support'),
    (0, common_1.Controller)('support-messages'),
    __metadata("design:paramtypes", [support_service_1.SupportService])
], SupportController);
//# sourceMappingURL=support.controller.js.map