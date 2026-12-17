import { type OrderStatus } from '../order';
export declare class FindOrdersQuery {
    status?: OrderStatus;
    area?: string;
    limit: number;
    offset: number;
    sort: string;
}
