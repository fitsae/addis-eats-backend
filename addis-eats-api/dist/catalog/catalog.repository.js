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
exports.CatalogRepository = void 0;
const common_1 = require("@nestjs/common");
let CatalogRepository = class CatalogRepository {
    targets = new Map();
    restaurants = new Map([
        [1, { id: 1, name: 'Habesha Kitchen' }],
        [2, { id: 2, name: 'Bole Grill' }],
        [3, { id: 3, name: 'Kirkos Cafe' }],
        [4, { id: 4, name: 'Yeka Bites' }],
    ]);
    dishes = new Map([
        [1, { id: 1, restaurantId: 1, name: 'Doro Wat', priceSantim: 45000 }],
        [2, { id: 2, restaurantId: 1, name: 'Injera Platter', priceSantim: 38000 }],
        [3, { id: 3, restaurantId: 2, name: 'Tibs', priceSantim: 42000 }],
        [4, { id: 4, restaurantId: 2, name: 'Kitfo', priceSantim: 55000 }],
        [5, { id: 5, restaurantId: 3, name: 'Shiro', priceSantim: 25000 }],
        [6, { id: 6, restaurantId: 3, name: 'Fresh Juice', priceSantim: 15000 }],
        [7, { id: 7, restaurantId: 4, name: 'Sambusa', priceSantim: 12000 }],
        [
            8,
            { id: 8, restaurantId: 4, name: 'Chicken Sandwich', priceSantim: 30000 },
        ],
    ]);
    constructor() {
        for (const restaurant of this.restaurants.values()) {
            this.targets.set(`restaurant:${restaurant.id}`, {
                kind: 'restaurant',
                id: restaurant.id,
                restaurantId: restaurant.id,
            });
        }
        for (const dish of this.dishes.values()) {
            this.targets.set(`dish:${dish.id}`, {
                kind: 'dish',
                id: dish.id,
                restaurantId: dish.restaurantId,
            });
        }
    }
    find(kind, id) {
        return this.targets.get(`${kind}:${id}`);
    }
    restaurant(id) {
        return this.restaurants.get(id);
    }
    allRestaurants() {
        return Array.from(this.restaurants.values());
    }
    dish(id) {
        return this.dishes.get(id);
    }
    async setImages(kind, id, keys) {
        const target = this.find(kind, id);
        if (!target) {
            throw new common_1.NotFoundException(`${kind} not found`);
        }
        const previous = { imageKey: target.imageKey, thumbKey: target.thumbKey };
        target.imageKey = keys.imageKey;
        target.thumbKey = keys.thumbKey;
        return previous;
    }
};
exports.CatalogRepository = CatalogRepository;
exports.CatalogRepository = CatalogRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], CatalogRepository);
//# sourceMappingURL=catalog.repository.js.map