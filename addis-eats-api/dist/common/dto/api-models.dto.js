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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SlowResponseDto = exports.OffloadResponseDto = exports.BlockResponseDto = exports.AreaResponseDto = exports.OkResponseDto = exports.DevMailDto = exports.MaintenanceSweepDto = exports.ImageUploadResponseDto = exports.SupportMessageDto = exports.SupportMessageAcceptedDto = exports.AuthUserDto = exports.TokenPairDto = exports.PublicUserDto = exports.OrderDto = exports.RestaurantDto = exports.DishDto = exports.ErrorResponseDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
class ErrorResponseDto {
    statusCode;
    error;
    message;
    path;
    timestamp;
    requestId;
    static _OPENAPI_METADATA_FACTORY() {
        return { statusCode: { required: true, type: () => Number }, error: { required: true, type: () => String }, message: { required: true, type: () => Object }, path: { required: true, type: () => String }, timestamp: { required: true, type: () => String }, requestId: { required: true, type: () => String } };
    }
}
exports.ErrorResponseDto = ErrorResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 404 }),
    __metadata("design:type", Number)
], ErrorResponseDto.prototype, "statusCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Not Found' }),
    __metadata("design:type", String)
], ErrorResponseDto.prototype, "error", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Order not found' }),
    __metadata("design:type", Object)
], ErrorResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '/api/orders/999' }),
    __metadata("design:type", String)
], ErrorResponseDto.prototype, "path", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-12-16T12:00:00.000Z' }),
    __metadata("design:type", String)
], ErrorResponseDto.prototype, "timestamp", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '6f1c2d8e-...' }),
    __metadata("design:type", String)
], ErrorResponseDto.prototype, "requestId", void 0);
class DishDto {
    id;
    restaurantId;
    name;
    priceSantim;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, restaurantId: { required: true, type: () => Number }, name: { required: true, type: () => String }, priceSantim: { required: true, type: () => Number } };
    }
}
exports.DishDto = DishDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], DishDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], DishDto.prototype, "restaurantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Doro Wat' }),
    __metadata("design:type", String)
], DishDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 45000 }),
    __metadata("design:type", Number)
], DishDto.prototype, "priceSantim", void 0);
class RestaurantDto {
    id;
    name;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, name: { required: true, type: () => String } };
    }
}
exports.RestaurantDto = RestaurantDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], RestaurantDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Habesha Kitchen' }),
    __metadata("design:type", String)
], RestaurantDto.prototype, "name", void 0);
class OrderDto {
    id;
    customerId;
    restaurantId;
    courierId;
    status;
    totalSantim;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, customerId: { required: true, type: () => String }, restaurantId: { required: true, type: () => Number }, courierId: { required: false, type: () => String }, status: { required: true, type: () => String }, totalSantim: { required: true, type: () => Number } };
    }
}
exports.OrderDto = OrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], OrderDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'u-1' }),
    __metadata("design:type", String)
], OrderDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], OrderDto.prototype, "restaurantId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'u-3' }),
    __metadata("design:type", String)
], OrderDto.prototype, "courierId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'PENDING',
        enum: [
            'PENDING',
            'PREPARING',
            'OUT_FOR_DELIVERY',
            'DELIVERED',
            'CANCELLED',
        ],
    }),
    __metadata("design:type", String)
], OrderDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 45000 }),
    __metadata("design:type", Number)
], OrderDto.prototype, "totalSantim", void 0);
class PublicUserDto {
    id;
    name;
    email;
    roles;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, email: { required: true, type: () => String }, roles: { required: true, type: () => [String] } };
    }
}
exports.PublicUserDto = PublicUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'u-1' }),
    __metadata("design:type", String)
], PublicUserDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Abebe Kebede' }),
    __metadata("design:type", String)
], PublicUserDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'abebe@addiseats.test' }),
    __metadata("design:type", String)
], PublicUserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['customer'], type: [String] }),
    __metadata("design:type", Array)
], PublicUserDto.prototype, "roles", void 0);
class TokenPairDto {
    accessToken;
    refreshToken;
    static _OPENAPI_METADATA_FACTORY() {
        return { accessToken: { required: true, type: () => String }, refreshToken: { required: true, type: () => String } };
    }
}
exports.TokenPairDto = TokenPairDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'access-token-from-login' }),
    __metadata("design:type", String)
], TokenPairDto.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'refresh-token-from-login' }),
    __metadata("design:type", String)
], TokenPairDto.prototype, "refreshToken", void 0);
class AuthUserDto {
    id;
    roles;
    restaurantId;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, roles: { required: true, type: () => [String] }, restaurantId: { required: false, type: () => Number } };
    }
}
exports.AuthUserDto = AuthUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'u-1' }),
    __metadata("design:type", String)
], AuthUserDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['customer'], type: [String] }),
    __metadata("design:type", Array)
], AuthUserDto.prototype, "roles", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1 }),
    __metadata("design:type", Number)
], AuthUserDto.prototype, "restaurantId", void 0);
class SupportMessageAcceptedDto {
    id;
    status;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, status: { required: true, type: () => String } };
    }
}
exports.SupportMessageAcceptedDto = SupportMessageAcceptedDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], SupportMessageAcceptedDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'PENDING_TRIAGE' }),
    __metadata("design:type", String)
], SupportMessageAcceptedDto.prototype, "status", void 0);
class SupportMessageDto {
    id;
    name;
    phone;
    message;
    status;
    category;
    confidence;
    reason;
    createdAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, name: { required: true, type: () => String }, phone: { required: true, type: () => String }, message: { required: true, type: () => String }, status: { required: true, type: () => String }, category: { required: false, type: () => String }, confidence: { required: false, type: () => Number }, reason: { required: false, type: () => String }, createdAt: { required: true, type: () => String } };
    }
}
exports.SupportMessageDto = SupportMessageDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], SupportMessageDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Abebe' }),
    __metadata("design:type", String)
], SupportMessageDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+251911234567' }),
    __metadata("design:type", String)
], SupportMessageDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'My order is late' }),
    __metadata("design:type", String)
], SupportMessageDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'CLASSIFIED',
        enum: ['PENDING_TRIAGE', 'CLASSIFIED', 'FALLBACK'],
    }),
    __metadata("design:type", String)
], SupportMessageDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'delivery' }),
    __metadata("design:type", String)
], SupportMessageDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 0.91 }),
    __metadata("design:type", Number)
], SupportMessageDto.prototype, "confidence", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'keyword match' }),
    __metadata("design:type", String)
], SupportMessageDto.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-12-16T12:00:00.000Z' }),
    __metadata("design:type", String)
], SupportMessageDto.prototype, "createdAt", void 0);
class ImageUploadResponseDto {
    imageKey;
    thumbKey;
    static _OPENAPI_METADATA_FACTORY() {
        return { imageKey: { required: true, type: () => String }, thumbKey: { required: true, type: () => String } };
    }
}
exports.ImageUploadResponseDto = ImageUploadResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'uuid.webp' }),
    __metadata("design:type", String)
], ImageUploadResponseDto.prototype, "imageKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'uuid-thumb.webp' }),
    __metadata("design:type", String)
], ImageUploadResponseDto.prototype, "thumbKey", void 0);
class MaintenanceSweepDto {
    queued;
    jobId;
    static _OPENAPI_METADATA_FACTORY() {
        return { queued: { required: true, type: () => Boolean }, jobId: { required: true, type: () => String } };
    }
}
exports.MaintenanceSweepDto = MaintenanceSweepDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], MaintenanceSweepDto.prototype, "queued", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'sweep-orphans-manual-1765900000000' }),
    __metadata("design:type", String)
], MaintenanceSweepDto.prototype, "jobId", void 0);
class DevMailDto {
    to;
    subject;
    html;
    text;
    idempotencyKey;
    static _OPENAPI_METADATA_FACTORY() {
        return { to: { required: true, type: () => String }, subject: { required: true, type: () => String }, html: { required: true, type: () => String }, text: { required: true, type: () => String }, idempotencyKey: { required: true, type: () => String } };
    }
}
exports.DevMailDto = DevMailDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'a***@addiseats.test' }),
    __metadata("design:type", String)
], DevMailDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Order 1 confirmed — Habesha Kitchen' }),
    __metadata("design:type", String)
], DevMailDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '<p>...</p>' }),
    __metadata("design:type", String)
], DevMailDto.prototype, "html", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Order 1 confirmed' }),
    __metadata("design:type", String)
], DevMailDto.prototype, "text", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'order-placed:1' }),
    __metadata("design:type", String)
], DevMailDto.prototype, "idempotencyKey", void 0);
class OkResponseDto {
    ok;
    message;
    static _OPENAPI_METADATA_FACTORY() {
        return { ok: { required: true, type: () => Boolean }, message: { required: false, type: () => String } };
    }
}
exports.OkResponseDto = OkResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], OkResponseDto.prototype, "ok", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'staff area' }),
    __metadata("design:type", String)
], OkResponseDto.prototype, "message", void 0);
class AreaResponseDto {
    area;
    static _OPENAPI_METADATA_FACTORY() {
        return { area: { required: true, type: () => String } };
    }
}
exports.AreaResponseDto = AreaResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Bole' }),
    __metadata("design:type", String)
], AreaResponseDto.prototype, "area", void 0);
class BlockResponseDto {
    blockedMs;
    static _OPENAPI_METADATA_FACTORY() {
        return { blockedMs: { required: true, type: () => Number } };
    }
}
exports.BlockResponseDto = BlockResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100 }),
    __metadata("design:type", Number)
], BlockResponseDto.prototype, "blockedMs", void 0);
class OffloadResponseDto {
    spunMs;
    static _OPENAPI_METADATA_FACTORY() {
        return { spunMs: { required: true, type: () => Number } };
    }
}
exports.OffloadResponseDto = OffloadResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100 }),
    __metadata("design:type", Number)
], OffloadResponseDto.prototype, "spunMs", void 0);
class SlowResponseDto {
    waitedMs;
    static _OPENAPI_METADATA_FACTORY() {
        return { waitedMs: { required: true, type: () => Number } };
    }
}
exports.SlowResponseDto = SlowResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 100,
        description: 'The number of milliseconds the handler waited.',
    }),
    __metadata("design:type", Number)
], SlowResponseDto.prototype, "waitedMs", void 0);
//# sourceMappingURL=api-models.dto.js.map