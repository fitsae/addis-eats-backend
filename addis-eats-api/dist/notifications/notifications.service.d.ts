import type { Queue } from 'bullmq';
import type { Order } from '../orders/order';
export interface OrderLine {
    name: string;
    priceSantim: number;
}
export interface OrderPlacedPayload {
    orderId: number;
    customerId: string;
    restaurantId: number;
    totalSantim: number;
    lines: OrderLine[];
    reqId?: string;
}
export declare class NotificationsService {
    private readonly queue;
    private readonly logger;
    constructor(queue: Queue);
    orderPlaced(order: Order, lines: OrderLine[]): void;
}
