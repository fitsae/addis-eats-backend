export declare const ORDER_STATUSES: readonly ["PENDING", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"];
export type OrderStatus = (typeof ORDER_STATUSES)[number];
export interface Order {
    id: number;
    customerId: string;
    restaurantId: number;
    courierId?: string;
    status: OrderStatus;
    totalSantim: number;
}
