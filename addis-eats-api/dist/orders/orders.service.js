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
var OrdersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const eventemitter2_1 = require("eventemitter2");
const request_context_1 = require("../common/request-context");
const catalog_repository_1 = require("../catalog/catalog.repository");
const notifications_service_1 = require("../notifications/notifications.service");
const order_events_1 = require("./order.events");
const order_policy_1 = require("./order.policy");
const order_repository_1 = require("./order.repository");
let OrdersService = OrdersService_1 = class OrdersService {
    repo;
    policy;
    catalog;
    notifications;
    events;
    logger = new common_1.Logger(OrdersService_1.name);
    constructor(repo, policy, catalog, notifications, events) {
        this.repo = repo;
        this.policy = policy;
        this.catalog = catalog;
        this.notifications = notifications;
        this.events = events;
    }
    findById(id) {
        return this.repo.findById(id);
    }
    async findVisibleTo(user) {
        const all = await this.repo.findAll();
        return all.filter((order) => this.policy.can(user, order, 'read'));
    }
    async setStatus(order, status) {
        const previousStatus = order.status;
        const saved = await this.repo.save({ ...order, status });
        const fact = {
            orderId: saved.id,
            customerId: saved.customerId,
            restaurantId: saved.restaurantId,
            courierId: saved.courierId,
            previousStatus,
            status: saved.status,
            changedAt: new Date().toISOString(),
        };
        this.logger.log({
            reqId: (0, request_context_1.currentReqId)(),
            msg: 'order status changed',
            orderId: saved.id,
            status: saved.status,
        });
        this.events.emit(order_events_1.ORDER_EVENTS.STATUS_CHANGED, fact);
        return saved;
    }
    async create(customerId, dto) {
        if (!this.catalog.restaurant(dto.restaurantId)) {
            throw new common_1.BadRequestException(`restaurant ${dto.restaurantId} does not exist`);
        }
        const dishes = dto.dishIds.map((id) => {
            const dish = this.catalog.dish(id);
            if (!dish || dish.restaurantId !== dto.restaurantId) {
                throw new common_1.BadRequestException(`dish ${id} is not on this restaurant's menu`);
            }
            return dish;
        });
        const totalSantim = dishes.reduce((sum, d) => sum + d.priceSantim, 0);
        const order = await this.repo.create({
            customerId,
            restaurantId: dto.restaurantId,
            status: 'PENDING',
            totalSantim,
        });
        this.logger.log({
            reqId: (0, request_context_1.currentReqId)(),
            msg: 'order created',
            orderId: order.id,
            totalSantim: order.totalSantim,
            customerId: order.customerId,
            restaurantId: order.restaurantId,
        });
        const placed = {
            orderId: order.id,
            customerId: order.customerId,
            restaurantId: order.restaurantId,
            totalSantim: order.totalSantim,
            placedAt: new Date().toISOString(),
        };
        this.events.emit(order_events_1.ORDER_EVENTS.PLACED, placed);
        this.notifications.orderPlaced(order, dishes.map((d) => ({ name: d.name, priceSantim: d.priceSantim })));
        return order;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = OrdersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(order_repository_1.ORDER_REPOSITORY)),
    __metadata("design:paramtypes", [Object, order_policy_1.OrderPolicy,
        catalog_repository_1.CatalogRepository,
        notifications_service_1.NotificationsService,
        eventemitter2_1.EventEmitter2])
], OrdersService);
//# sourceMappingURL=orders.service.js.map