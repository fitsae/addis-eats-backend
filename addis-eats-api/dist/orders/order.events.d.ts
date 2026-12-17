import type { OrderStatus } from './order';
export declare const ORDER_EVENTS: {
    readonly PLACED: "order.placed";
    readonly STATUS_CHANGED: "order.status_changed";
};
export interface OrderPlaced {
    orderId: number;
    customerId: string;
    restaurantId: number;
    totalSantim: number;
    placedAt: string;
}
export interface OrderStatusChanged {
    orderId: number;
    customerId: string;
    restaurantId: number;
    courierId?: string;
    previousStatus: OrderStatus;
    status: OrderStatus;
    changedAt: string;
}
