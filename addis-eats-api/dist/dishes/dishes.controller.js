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
exports.DishesController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const public_decorator_1 = require("../auth/public.decorator");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const create_dish_dto_1 = require("./dto/create-dish.dto");
const update_dish_dto_1 = require("./dto/update-dish.dto");
const dishes_service_1 = require("./dishes.service");
let DishesController = class DishesController {
    dishes;
    constructor(dishes) {
        this.dishes = dishes;
    }
    findAll(restaurantId) {
        return this.dishes.findAll(restaurantId);
    }
    findOne(id) {
        return this.dishes.findOne(id);
    }
    create(req, dto) {
        return this.dishes.create(req.user, dto);
    }
    update(req, id, dto) {
        return this.dishes.update(req.user, id, dto);
    }
};
exports.DishesController = DishesController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({
        summary: 'List dishes, optionally for one restaurant (no token needed)',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'restaurantId',
        required: false,
        type: Number,
        example: 1,
        description: 'Filter to one restaurant. Omit to list all dishes.',
    }),
    (0, swagger_1.ApiOkResponse)({
        type: api_models_dto_1.DishDto,
        isArray: true,
        description: 'Matching dishes.',
    }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('restaurantId', new common_1.ParseIntPipe({ optional: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DishesController.prototype, "findAll", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get one dish (no token needed)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1, description: 'Dish id.' }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.DishDto }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Dish does not exist.',
    }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DishesController.prototype, "findOne", null);
__decorate([
    (0, roles_decorator_1.Roles)('restaurant', 'staff'),
    (0, swagger_1.ApiOperation)({
        summary: 'Add a dish (restaurant owner for own restaurant, or staff)',
        description: 'Restaurant owners can only add dishes to their own restaurant. Staff can add to any restaurant.',
    }),
    (0, swagger_1.ApiCreatedResponse)({ type: api_models_dto_1.DishDto, description: 'Dish created.' }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Validation failed, or restaurant does not exist.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Caller is not the owner of that restaurant.',
    }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_dish_dto_1.CreateDishDto]),
    __metadata("design:returntype", Promise)
], DishesController.prototype, "create", null);
__decorate([
    (0, roles_decorator_1.Roles)('restaurant', 'staff'),
    (0, swagger_1.ApiOperation)({
        summary: 'Update a dish (restaurant owner for own restaurant, or staff)',
        description: 'The body is a partial update. Unknown fields (for example restaurantId) are rejected with 400.',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1, description: 'Dish id.' }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.DishDto, description: 'Dish updated.' }),
    (0, swagger_1.ApiBadRequestResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Validation failed.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: "Caller is not the owner of that dish's restaurant.",
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Dish does not exist.',
    }),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, update_dish_dto_1.UpdateDishDto]),
    __metadata("design:returntype", Promise)
], DishesController.prototype, "update", null);
exports.DishesController = DishesController = __decorate([
    (0, swagger_1.ApiTags)('dishes'),
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, common_1.Controller)('dishes'),
    __metadata("design:paramtypes", [dishes_service_1.DishesService])
], DishesController);
//# sourceMappingURL=dishes.controller.js.map