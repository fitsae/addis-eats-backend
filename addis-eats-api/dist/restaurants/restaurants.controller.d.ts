import type { RestaurantInfo } from '../catalog/catalog.repository';
import type { Dish } from '../dishes/dishes.repository';
import { DishesService } from '../dishes/dishes.service';
import { RestaurantsService } from './restaurants.service';
export declare class RestaurantsController {
    private readonly restaurants;
    private readonly dishes;
    constructor(restaurants: RestaurantsService, dishes: DishesService);
    findAll(): RestaurantInfo[];
    findDishes(id: number): Promise<Dish[]>;
    findOne(id: number): RestaurantInfo;
}
