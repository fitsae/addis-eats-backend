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
exports.OrdersController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const check_policy_decorator_1 = require("./check-policy.decorator");
const create_order_dto_1 = require("./dto/create-order.dto");
const update_status_dto_1 = require("./dto/update-status.dto");
const orders_service_1 = require("./orders.service");
const ALL_ROLES = ['customer', 'courier', 'restaurant', 'staff'];
let OrdersController = class OrdersController {
    orders;
    constructor(orders) {
        this.orders = orders;
    }
    create(req, dto) {
        return this.orders.create(req.user.id, dto);
    }
    list(req) {
        return this.orders.findVisibleTo(req.user);
    }
    get(req) {
        return req.order;
    }
    cancel(req) {
        return this.orders.setStatus(req.order, 'CANCELLED');
    }
    updateStatus(req, dto) {
        return this.orders.setStatus(req.order, dto.status);
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, roles_decorator_1.Roles)('customer'),
    (0, swagger_1.ApiOperation)({ summary: 'Place an order (customer)' }),
    (0, swagger_1.ApiCreatedResponse)({
        type: api_models_dto_1.OrderDto,
        description: 'Order placed; confirmation email queued.',
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Unknown restaurant or dish, or a dish from another restaurant.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({ type: api_models_dto_1.ErrorResponseDto, description: 'Caller is not a customer.' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_order_dto_1.CreateOrderDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "create", null);
__decorate([
    (0, roles_decorator_1.Roles)(...ALL_ROLES),
    (0, swagger_1.ApiOperation)({ summary: 'List the orders the caller is allowed to see' }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.OrderDto, isArray: true, description: 'Visible orders.' }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "list", null);
__decorate([
    (0, roles_decorator_1.Roles)(...ALL_ROLES),
    (0, check_policy_decorator_1.CheckPolicy)('read'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get one order',
        description: 'Refused with 404 rather than 403 when the caller cannot read the order, to avoid id enumeration.',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1, description: 'Order id.' }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.OrderDto }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Order does not exist, or the caller cannot see it.',
    }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Object)
], OrdersController.prototype, "get", null);
__decorate([
    (0, roles_decorator_1.Roles)('customer'),
    (0, check_policy_decorator_1.CheckPolicy)('cancel'),
    (0, swagger_1.ApiOperation)({ summary: 'Cancel an order (customer, while PENDING)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1, description: 'Order id.' }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.OrderDto, description: 'Order cancelled.' }),
    (0, swagger_1.ApiForbiddenResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Order is no longer PENDING, or caller is not the customer.',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Order does not exist, or the caller cannot see it.',
    }),
    (0, common_1.Post)(':id/cancel'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "cancel", null);
__decorate([
    (0, roles_decorator_1.Roles)('courier', 'restaurant', 'staff'),
    (0, check_policy_decorator_1.CheckPolicy)('updateStatus'),
    (0, swagger_1.ApiOperation)({ summary: 'Move an order to its next status (courier, restaurant or staff)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1, description: 'Order id.' }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.OrderDto, description: 'Status updated.' }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Status is not a known order status.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'This role cannot set that status on this order.',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Order does not exist, or the caller cannot see it.',
    }),
    (0, common_1.Patch)(':id/status'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, update_status_dto_1.UpdateStatusDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "updateStatus", null);
exports.OrdersController = OrdersController = __decorate([
    (0, swagger_1.ApiTags)('orders'),
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, common_1.Controller)('orders'),
    __metadata("design:paramtypes", [orders_service_1.OrdersService])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map