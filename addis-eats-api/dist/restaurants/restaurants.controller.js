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
exports.RestaurantsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const public_decorator_1 = require("../auth/public.decorator");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const dishes_service_1 = require("../dishes/dishes.service");
const restaurants_service_1 = require("./restaurants.service");
let RestaurantsController = class RestaurantsController {
    restaurants;
    dishes;
    constructor(restaurants, dishes) {
        this.restaurants = restaurants;
        this.dishes = dishes;
    }
    findAll() {
        return this.restaurants.findAll();
    }
    findDishes(id) {
        this.restaurants.findOne(id);
        return this.dishes.findAll(id);
    }
    findOne(id) {
        return this.restaurants.findOne(id);
    }
};
exports.RestaurantsController = RestaurantsController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'List all restaurants (no token needed)' }),
    (0, swagger_1.ApiOkResponse)({
        type: api_models_dto_1.RestaurantDto,
        isArray: true,
        description: 'All restaurants.',
    }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Array)
], RestaurantsController.prototype, "findAll", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'List dishes for one restaurant (no token needed)' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: Number,
        example: 1,
        description: 'Restaurant id.',
    }),
    (0, swagger_1.ApiOkResponse)({
        type: api_models_dto_1.DishDto,
        isArray: true,
        description: 'Dishes for the restaurant.',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Restaurant does not exist.',
    }),
    (0, common_1.Get)(':id/dishes'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "findDishes", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get one restaurant (no token needed)' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: Number,
        example: 1,
        description: 'Restaurant id.',
    }),
    (0, swagger_1.ApiOkResponse)({ type: api_models_dto_1.RestaurantDto, description: 'The restaurant.' }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Restaurant does not exist.',
    }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Object)
], RestaurantsController.prototype, "findOne", null);
exports.RestaurantsController = RestaurantsController = __decorate([
    (0, swagger_1.ApiTags)('restaurants'),
    (0, common_1.Controller)('restaurants'),
    __metadata("design:paramtypes", [restaurants_service_1.RestaurantsService,
        dishes_service_1.DishesService])
], RestaurantsController);
//# sourceMappingURL=restaurants.controller.js.map