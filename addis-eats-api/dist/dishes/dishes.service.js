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
exports.DishesService = void 0;
const common_1 = require("@nestjs/common");
const catalog_repository_1 = require("../catalog/catalog.repository");
const dishes_repository_1 = require("./dishes.repository");
let DishesService = class DishesService {
    repo;
    catalog;
    constructor(repo, catalog) {
        this.repo = repo;
        this.catalog = catalog;
    }
    async findAll(restaurantId) {
        const all = await this.repo.findAll();
        return restaurantId === undefined
            ? all
            : all.filter((d) => d.restaurantId === restaurantId);
    }
    async findOne(id) {
        const dish = await this.repo.findById(id);
        if (!dish) {
            throw new common_1.NotFoundException(`Dish ${id} not found`);
        }
        return dish;
    }
    async create(user, dto) {
        if (!this.catalog.restaurant(dto.restaurantId)) {
            throw new common_1.BadRequestException(`restaurant ${dto.restaurantId} does not exist`);
        }
        const isStaff = user.roles.includes('staff');
        if (!isStaff && user.restaurantId !== dto.restaurantId) {
            throw new common_1.ForbiddenException('You can only add dishes to your own restaurant');
        }
        return this.repo.create({
            restaurantId: dto.restaurantId,
            name: dto.name,
            priceSantim: dto.priceSantim,
        });
    }
    async update(user, id, dto) {
        const dish = await this.repo.findById(id);
        if (!dish) {
            throw new common_1.NotFoundException(`Dish ${id} not found`);
        }
        const isStaff = user.roles.includes('staff');
        if (!isStaff && user.restaurantId !== dish.restaurantId) {
            throw new common_1.ForbiddenException('You can only edit dishes for your own restaurant');
        }
        const updated = await this.repo.update(id, dto);
        if (!updated) {
            throw new common_1.NotFoundException(`Dish ${id} not found`);
        }
        return updated;
    }
};
exports.DishesService = DishesService;
exports.DishesService = DishesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(dishes_repository_1.DISH_REPOSITORY)),
    __metadata("design:paramtypes", [Object, catalog_repository_1.CatalogRepository])
], DishesService);
//# sourceMappingURL=dishes.service.js.map