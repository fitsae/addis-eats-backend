import type { Request } from 'express';
import type { AuthUser } from '../auth/jwt.strategy';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import type { Order } from './order';
import { OrdersService } from './orders.service';
type PolicyRequest = Request & {
    user: AuthUser;
    order: Order;
};
export declare class OrdersController {
    private readonly orders;
    constructor(orders: OrdersService);
    create(req: Request & {
        user: AuthUser;
    }, dto: CreateOrderDto): Promise<Order>;
    list(req: Request & {
        user: AuthUser;
    }): Promise<Order[]>;
    get(req: PolicyRequest): Order;
    cancel(req: PolicyRequest): Promise<Order>;
    updateStatus(req: PolicyRequest, dto: UpdateStatusDto): Promise<Order>;
}
export {};
