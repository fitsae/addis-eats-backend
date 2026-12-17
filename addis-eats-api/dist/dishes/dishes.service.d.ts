import type { AuthUser } from '../auth/jwt.strategy';
import { CatalogRepository } from '../catalog/catalog.repository';
import { CreateDishDto } from './dto/create-dish.dto';
import { UpdateDishDto } from './dto/update-dish.dto';
import { type Dish, type DishRepository } from './dishes.repository';
export declare class DishesService {
    private readonly repo;
    private readonly catalog;
    constructor(repo: DishRepository, catalog: CatalogRepository);
    findAll(restaurantId?: number): Promise<Dish[]>;
    findOne(id: number): Promise<Dish>;
    create(user: AuthUser, dto: CreateDishDto): Promise<Dish>;
    update(user: AuthUser, id: number, dto: UpdateDishDto): Promise<Dish>;
}
