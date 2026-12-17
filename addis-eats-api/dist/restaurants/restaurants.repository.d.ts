import { Restaurant } from './restaurant.entity';
export declare const RESTAURANT_REPOSITORY: unique symbol;
export interface RestaurantRepository {
    findAll(): Restaurant[];
    findById(id: number): Restaurant | undefined;
    exists(id: number): boolean;
}
export declare class InMemoryRestaurantRepository implements RestaurantRepository {
    private readonly items;
    constructor(seed: Restaurant[]);
    findAll(): Restaurant[];
    findById(id: number): Restaurant | undefined;
    exists(id: number): boolean;
}
