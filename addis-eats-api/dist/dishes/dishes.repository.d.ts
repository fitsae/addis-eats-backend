export interface Dish {
    id: number;
    restaurantId: number;
    name: string;
    priceSantim: number;
}
export declare const DISH_REPOSITORY = "DISH_REPOSITORY";
export interface DishRepository {
    findAll(): Promise<Dish[]>;
    findById(id: number): Promise<Dish | undefined>;
    create(input: Omit<Dish, 'id'>): Promise<Dish>;
    update(id: number, patch: Partial<Pick<Dish, 'name' | 'priceSantim'>>): Promise<Dish | undefined>;
}
export declare class InMemoryDishRepository implements DishRepository {
    private readonly dishes;
    private nextId;
    findAll(): Promise<Dish[]>;
    findById(id: number): Promise<Dish | undefined>;
    create(input: Omit<Dish, 'id'>): Promise<Dish>;
    update(id: number, patch: Partial<Pick<Dish, 'name' | 'priceSantim'>>): Promise<Dish | undefined>;
}
