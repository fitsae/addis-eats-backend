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
exports.ProbeController = void 0;
const openapi = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const public_decorator_1 = require("../auth/public.decorator");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const parse_area_pipe_1 = require("../common/pipes/parse-area.pipe");
const slow_service_1 = require("./slow.service");
let ProbeController = class ProbeController {
    slow;
    constructor(slow) {
        this.slow = slow;
    }
    slowRoute(ms) {
        return this.slow.wait(ms);
    }
    staffOnly() {
        return { ok: true, message: 'staff area' };
    }
    area(area) {
        return { area };
    }
    health() {
        return { ok: true };
    }
    open() {
        return { ok: true };
    }
    echo(body) {
        return body;
    }
};
exports.ProbeController = ProbeController;
__decorate([
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, swagger_1.ApiOperation)({ summary: 'Wait for a delay, then answer' }),
    (0, swagger_1.ApiQuery)({
        name: 'ms',
        required: false,
        type: Number,
        example: 100,
        description: 'Delay in milliseconds. Default 0.',
    }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.SlowResponseDto, description: 'Waited as requested.' }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'ms is not a whole number.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 408,
        description: 'Handler took longer than 5 seconds.',
    }),
    (0, common_1.Get)('slow'),
    __param(0, (0, common_1.Query)('ms', new common_1.DefaultValuePipe(0), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProbeController.prototype, "slowRoute", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, roles_decorator_1.Roles)('staff'),
    (0, swagger_1.ApiOperation)({ summary: 'Staff-only area (token needs the staff role)' }),
    (0, swagger_1.ApiOkResponse)({
        type: api_models_dto_1.OkResponseDto,
        description: 'Caller has the staff role.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Token does not carry the staff role.',
    }),
    (0, common_1.Get)('staff'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProbeController.prototype, "staffOnly", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, swagger_1.ApiOperation)({ summary: 'Accept an area name in any letter case' }),
    (0, swagger_1.ApiQuery)({
        name: 'area',
        required: true,
        example: 'Bole',
        description: 'One of the four known delivery areas.',
    }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.AreaResponseDto, description: 'Area is valid.' }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Area is not one of the four known areas.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, common_1.Get)('area'),
    __param(0, (0, common_1.Query)('area', parse_area_pipe_1.ParseAreaPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProbeController.prototype, "area", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, throttler_1.SkipThrottle)(),
    (0, swagger_1.ApiOperation)({ summary: 'Health check' }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.OkResponseDto, description: 'Service is up.' }),
    (0, common_1.Get)('health'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProbeController.prototype, "health", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Open route, no token needed' }),
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.OkResponseDto, description: 'Always answers.' }),
    (0, common_1.Get)('open'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProbeController.prototype, "open", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Echo a JSON body (logs are redacted)' }),
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: { name: { type: 'string' }, phone: { type: 'string' } },
            example: { name: 'Abebe', phone: '+251911234567' },
        },
    }),
    (0, swagger_1.ApiCreatedResponse)({ description: 'Body echoed back.' }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, common_1.Post)('echo'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProbeController.prototype, "echo", null);
exports.ProbeController = ProbeController = __decorate([
    (0, swagger_1.ApiTags)('probe'),
    (0, common_1.Controller)('probe'),
    __metadata("design:paramtypes", [slow_service_1.SlowService])
], ProbeController);
//# sourceMappingURL=probe.controller.js.map