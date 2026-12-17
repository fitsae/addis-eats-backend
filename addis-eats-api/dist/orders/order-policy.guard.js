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
exports.OrderPolicyGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const check_policy_decorator_1 = require("./check-policy.decorator");
const order_policy_1 = require("./order.policy");
const orders_service_1 = require("./orders.service");
let OrderPolicyGuard = class OrderPolicyGuard {
    reflector;
    orders;
    policy;
    constructor(reflector, orders, policy) {
        this.reflector = reflector;
        this.orders = orders;
        this.policy = policy;
    }
    async canActivate(context) {
        const action = this.reflector.getAllAndOverride(check_policy_decorator_1.POLICY_ACTION_KEY, [context.getHandler(), context.getClass()]);
        if (!action) {
            return true;
        }
        const req = context.switchToHttp().getRequest();
        const id = Number(req.params.id);
        const order = Number.isInteger(id)
            ? await this.orders.findById(id)
            : undefined;
        if (!order || !this.policy.can(req.user, order, 'read')) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (action !== 'read') {
            const next = action === 'updateStatus'
                ? req.body?.status
                : undefined;
            if (!this.policy.can(req.user, order, action, next)) {
                throw new common_1.ForbiddenException('This role cannot perform that action on this order');
            }
        }
        req.order = order;
        return true;
    }
};
exports.OrderPolicyGuard = OrderPolicyGuard;
exports.OrderPolicyGuard = OrderPolicyGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector,
        orders_service_1.OrdersService,
        order_policy_1.OrderPolicy])
], OrderPolicyGuard);
//# sourceMappingURL=order-policy.guard.js.map