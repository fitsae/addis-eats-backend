import { Order } from './order';
export declare const ORDER_REPOSITORY = "ORDER_REPOSITORY";
export interface OrderRepository {
    findAll(): Promise<Order[]>;
    findById(id: number): Promise<Order | undefined>;
    create(input: Omit<Order, 'id'>): Promise<Order>;
    save(order: Order): Promise<Order>;
}
export declare class InMemoryOrderRepository implements OrderRepository {
    private readonly orders;
    private nextId;
    findAll(): Promise<Order[]>;
    findById(id: number): Promise<Order | undefined>;
    create(input: Omit<Order, 'id'>): Promise<Order>;
    save(order: Order): Promise<Order>;
}
