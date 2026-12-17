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
exports.AuthController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const auth_service_1 = require("./auth.service");
const auth_dto_1 = require("./dto/auth.dto");
const public_decorator_1 = require("./public.decorator");
let AuthController = class AuthController {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    register(dto) {
        return this.auth.register(dto);
    }
    login(dto) {
        return this.auth.login(dto);
    }
    refresh(dto) {
        return this.auth.refresh(dto.refreshToken);
    }
    me(req) {
        return req.user;
    }
    logout() {
        return;
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Register a new customer account',
        description: 'The body is validated with whitelist + forbidNonWhitelisted; unknown fields such as roles are rejected with 400. No password or hash is returned in the response.',
    }),
    (0, swagger_1.ApiCreatedResponse)({ type: api_models_dto_1.PublicUserDto, description: 'Account created.' }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Validation failed (e.g. short password, unknown field).',
    }),
    (0, swagger_1.ApiConflictResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Email is already registered.',
    }),
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.RegisterDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, throttler_1.Throttle)({ default: { limit: 5, ttl: 60000 } }),
    (0, public_decorator_1.Public)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Log in and receive an access and a refresh token',
        description: 'Rate limited to 5 attempts per minute per client. The next attempt returns 429 with Retry-After.',
    }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.TokenPairDto, description: 'Tokens issued.' }),
    (0, swagger_1.ApiBadRequestResponse)({ type: api_models_dto_1.ErrorResponseDto, description: 'Malformed request body.' }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Invalid email or password (same message for both).',
    }),
    (0, swagger_1.ApiTooManyRequestsResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Too many login attempts; see Retry-After header.',
    }),
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.LoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Rotate both tokens using a refresh token',
        description: 'On success, the old refresh token no longer works. Reusing an old refresh token is refused with 401.',
    }),
    (0, swagger_1.ApiOkResponse)({
        type: api_models_dto_1.TokenPairDto,
        description: 'New token pair issued; old refresh token no longer works.',
    }),
    (0, swagger_1.ApiBadRequestResponse)({ type: api_models_dto_1.ErrorResponseDto, description: 'Malformed request body.' }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Refresh token invalid, expired, tampered or already used.',
    }),
    (0, common_1.Post)('refresh'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.RefreshDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, swagger_1.ApiOperation)({ summary: 'Return the user the access token belongs to' }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.AuthUserDto, description: 'Current user.' }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, common_1.Get)('me'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Object)
], AuthController.prototype, "me", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, common_1.HttpCode)(204),
    (0, swagger_1.ApiOperation)({
        summary: 'Log out (client discards its tokens)',
        description: 'The client discards the access and refresh tokens. There is no server-side session table; see GAPS.md.',
    }),
    (0, swagger_1.ApiNoContentResponse)({ description: 'Logged out.' }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, common_1.Post)('logout'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "logout", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('auth'),
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map