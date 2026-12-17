"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryRestaurantRepository = exports.RESTAURANT_REPOSITORY = void 0;
exports.RESTAURANT_REPOSITORY = Symbol('RESTAURANT_REPOSITORY');
class InMemoryRestaurantRepository {
    items;
    constructor(seed) {
        this.items = seed.map((r) => ({ ...r }));
    }
    findAll() {
        return this.items;
    }
    findById(id) {
        return this.items.find((r) => r.id === id);
    }
    exists(id) {
        return this.items.some((r) => r.id === id);
    }
}
exports.InMemoryRestaurantRepository = InMemoryRestaurantRepository;
//# sourceMappingURL=restaurants.repository.js.map