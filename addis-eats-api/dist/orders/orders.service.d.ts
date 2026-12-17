import type { AuthUser } from '../auth/jwt.strategy';
import { EventEmitter2 } from 'eventemitter2';
import { CatalogRepository } from '../catalog/catalog.repository';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateOrderDto } from './dto/create-order.dto';
import type { Order, OrderStatus } from './order';
import { OrderPolicy } from './order.policy';
import { type OrderRepository } from './order.repository';
export declare class OrdersService {
    private readonly repo;
    private readonly policy;
    private readonly catalog;
    private readonly notifications;
    private readonly events;
    private readonly logger;
    constructor(repo: OrderRepository, policy: OrderPolicy, catalog: CatalogRepository, notifications: NotificationsService, events: EventEmitter2);
    findById(id: number): Promise<Order | undefined>;
    findVisibleTo(user: AuthUser): Promise<Order[]>;
    setStatus(order: Order, status: OrderStatus): Promise<Order>;
    create(customerId: string, dto: CreateOrderDto): Promise<Order>;
}
