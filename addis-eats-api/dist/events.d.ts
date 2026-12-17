export declare const EVENTS: {
    readonly ORDER_STATUS_CHANGED: "order.status.changed";
    readonly DISH_UPDATED: "dish.updated";
};
export interface OrderStatusChangedEvent {
    orderId: number;
    from: string;
    to: string;
    customerId: string;
    restaurantId: number;
    courierId?: string;
}
export interface DishUpdatedEvent {
    dishId: number;
    restaurantId: number;
    priceSantim: number;
    available: boolean;
}
