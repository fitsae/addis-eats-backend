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
var OrdersGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersGateway = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const jwt_1 = require("@nestjs/jwt");
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const config_1 = require("../config/config");
const order_events_1 = require("../orders/order.events");
const order_policy_1 = require("../orders/order.policy");
const orders_service_1 = require("../orders/orders.service");
const ws_auth_1 = require("./ws-auth");
function corsOriginCheck(origin, callback) {
    const allowed = config_1.config.CORS_ORIGINS.split(',')
        .map((o) => o.trim())
        .filter((o) => o.length > 0);
    callback(null, !origin || allowed.includes(origin));
}
let OrdersGateway = OrdersGateway_1 = class OrdersGateway {
    jwt;
    orders;
    policy;
    server;
    logger = new common_1.Logger(OrdersGateway_1.name);
    constructor(jwt, orders, policy) {
        this.jwt = jwt;
        this.orders = orders;
        this.policy = policy;
    }
    async handleConnection(client) {
        const user = await (0, ws_auth_1.verifySocketToken)(this.jwt, client);
        if (!user) {
            this.logger.warn(`rejected socket=${client.id} reason=missing-or-invalid-token`);
            client.emit('auth_error', { message: 'Missing or invalid token' });
            client.disconnect(true);
            return;
        }
        client.data.user = user;
        await client.join(`user:${user.id}`);
        if (user.roles.includes('restaurant') && user.restaurantId !== undefined) {
            await client.join(`restaurant:${user.restaurantId}`);
        }
        if (user.roles.includes('staff')) {
            await client.join('staff');
        }
        this.logger.log(`connected socket=${client.id} user=${user.id} roles=${user.roles.join(',')}`);
    }
    handleDisconnect(client) {
        const user = client.data.user;
        this.logger.log(`disconnected socket=${client.id} user=${user?.id ?? 'none'}`);
    }
    async watchOrder(client, body) {
        const user = client.data.user;
        if (!user) {
            throw new websockets_1.WsException('Not authenticated');
        }
        const id = Number(body?.orderId);
        const order = Number.isInteger(id)
            ? await this.orders.findById(id)
            : undefined;
        if (!order || !this.policy.can(user, order, 'read')) {
            this.logger.warn(`refused watch socket=${client.id} user=${user.id} order=${body?.orderId}`);
            throw new websockets_1.WsException('Order not found');
        }
        await client.join(`order:${order.id}`);
        this.logger.log(`watching socket=${client.id} user=${user.id} order=${order.id}`);
        return { ok: true, orderId: order.id, status: order.status };
    }
    onStatusChanged(event) {
        const rooms = [
            `order:${event.orderId}`,
            `user:${event.customerId}`,
            `restaurant:${event.restaurantId}`,
            'staff',
        ];
        if (event.courierId) {
            rooms.push(`user:${event.courierId}`);
        }
        this.server.to(rooms).emit('order.status_changed', event);
        this.logger.log(`pushed order=${event.orderId} status=${event.status} rooms=${rooms.length}`);
    }
};
exports.OrdersGateway = OrdersGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], OrdersGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('watchOrder'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], OrdersGateway.prototype, "watchOrder", null);
__decorate([
    (0, event_emitter_1.OnEvent)(order_events_1.ORDER_EVENTS.STATUS_CHANGED),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], OrdersGateway.prototype, "onStatusChanged", null);
exports.OrdersGateway = OrdersGateway = OrdersGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({
        namespace: '/orders',
        cors: { origin: corsOriginCheck, credentials: true },
    }),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        orders_service_1.OrdersService,
        order_policy_1.OrderPolicy])
], OrdersGateway);
//# sourceMappingURL=orders.gateway.js.map