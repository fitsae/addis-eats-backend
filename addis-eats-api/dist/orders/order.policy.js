"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderPolicy = void 0;
exports.assertNever = assertNever;
function assertNever(value) {
    throw new Error(`Unhandled order action: ${String(value)}`);
}
const COURIER_NEXT = ['OUT_FOR_DELIVERY', 'DELIVERED'];
const RESTAURANT_NEXT = ['PREPARING'];
class OrderPolicy {
    can(user, order, action, nextStatus) {
        if (user.roles.includes('staff')) {
            return true;
        }
        const isCustomer = user.roles.includes('customer') && order.customerId === user.id;
        const isCourier = user.roles.includes('courier') && order.courierId === user.id;
        const isRestaurant = user.roles.includes('restaurant') &&
            user.restaurantId !== undefined &&
            order.restaurantId === user.restaurantId;
        switch (action) {
            case 'read':
                return isCustomer || isCourier || isRestaurant;
            case 'cancel':
                return isCustomer && order.status === 'PENDING';
            case 'updateStatus':
                if (nextStatus === undefined) {
                    return false;
                }
                if (isCourier) {
                    return COURIER_NEXT.includes(nextStatus);
                }
                if (isRestaurant) {
                    return RESTAURANT_NEXT.includes(nextStatus);
                }
                return false;
            default:
                return assertNever(action);
        }
    }
}
exports.OrderPolicy = OrderPolicy;
//# sourceMappingURL=order.policy.js.map