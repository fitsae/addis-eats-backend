import type { RestaurantInfo } from '../catalog/catalog.repository';
import { RestaurantsService } from './restaurants.service';
export declare class RestaurantsController {
    private readonly restaurants;
    constructor(restaurants: RestaurantsService);
    findAll(): RestaurantInfo[];
    findOne(id: number): RestaurantInfo;
}
