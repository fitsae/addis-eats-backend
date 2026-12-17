"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DishesModule = void 0;
const common_1 = require("@nestjs/common");
const catalog_module_1 = require("../catalog/catalog.module");
const dishes_controller_1 = require("./dishes.controller");
const dishes_service_1 = require("./dishes.service");
const dishes_repository_1 = require("./dishes.repository");
let DishesModule = class DishesModule {
};
exports.DishesModule = DishesModule;
exports.DishesModule = DishesModule = __decorate([
    (0, common_1.Module)({
        imports: [catalog_module_1.CatalogModule],
        controllers: [dishes_controller_1.DishesController],
        providers: [
            dishes_service_1.DishesService,
            dishes_repository_1.InMemoryDishRepository,
            { provide: dishes_repository_1.DISH_REPOSITORY, useExisting: dishes_repository_1.InMemoryDishRepository },
        ],
        exports: [dishes_service_1.DishesService],
    })
], DishesModule);
//# sourceMappingURL=dishes.module.js.map