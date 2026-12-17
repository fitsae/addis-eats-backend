"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryDishRepository = exports.DISH_REPOSITORY = void 0;
const common_1 = require("@nestjs/common");
const dishes_seed_1 = require("./dishes.seed");
exports.DISH_REPOSITORY = 'DISH_REPOSITORY';
let InMemoryDishRepository = class InMemoryDishRepository {
    dishes = new Map(dishes_seed_1.DISH_SEED.map((d) => [d.id, { ...d }]));
    nextId = dishes_seed_1.DISH_SEED.length + 1;
    async findAll() {
        return Array.from(this.dishes.values());
    }
    async findById(id) {
        return this.dishes.get(id);
    }
    async create(input) {
        const dish = { id: this.nextId++, ...input };
        this.dishes.set(dish.id, dish);
        return dish;
    }
    async update(id, patch) {
        const existing = this.dishes.get(id);
        if (!existing)
            return undefined;
        const updated = { ...existing, ...patch };
        this.dishes.set(id, updated);
        return updated;
    }
};
exports.InMemoryDishRepository = InMemoryDishRepository;
exports.InMemoryDishRepository = InMemoryDishRepository = __decorate([
    (0, common_1.Injectable)()
], InMemoryDishRepository);
//# sourceMappingURL=dishes.repository.js.map