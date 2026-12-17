import { CatalogRepository, type RestaurantInfo } from '../catalog/catalog.repository';
export declare class RestaurantsService {
    private readonly catalog;
    constructor(catalog: CatalogRepository);
    findAll(): RestaurantInfo[];
    findOne(id: number): RestaurantInfo;
}
