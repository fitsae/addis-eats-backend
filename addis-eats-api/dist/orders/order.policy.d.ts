import { AuthUser } from '../auth/jwt.strategy';
import { Order, OrderStatus } from './order';
export type OrderAction = 'read' | 'cancel' | 'updateStatus';
export declare function assertNever(value: never): never;
export declare class OrderPolicy {
    can(user: AuthUser, order: Order, action: OrderAction, nextStatus?: OrderStatus): boolean;
}
