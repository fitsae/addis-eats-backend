"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryOrderRepository = exports.ORDER_REPOSITORY = void 0;
const common_1 = require("@nestjs/common");
const orders_seed_1 = require("./orders.seed");
exports.ORDER_REPOSITORY = 'ORDER_REPOSITORY';
let InMemoryOrderRepository = class InMemoryOrderRepository {
    orders = new Map(orders_seed_1.ORDER_SEED.map((o) => [o.id, { ...o }]));
    nextId = orders_seed_1.ORDER_SEED.length + 1;
    async findAll() {
        return Array.from(this.orders.values());
    }
    async findById(id) {
        return this.orders.get(id);
    }
    async create(input) {
        const order = { id: this.nextId++, ...input };
        this.orders.set(order.id, order);
        return order;
    }
    async save(order) {
        this.orders.set(order.id, order);
        return order;
    }
};
exports.InMemoryOrderRepository = InMemoryOrderRepository;
exports.InMemoryOrderRepository = InMemoryOrderRepository = __decorate([
    (0, common_1.Injectable)()
], InMemoryOrderRepository);
//# sourceMappingURL=order.repository.js.map