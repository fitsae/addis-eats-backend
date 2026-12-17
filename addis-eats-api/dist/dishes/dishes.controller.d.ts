import type { Request } from 'express';
import type { AuthUser } from '../auth/jwt.strategy';
import { CreateDishDto } from './dto/create-dish.dto';
import { UpdateDishDto } from './dto/update-dish.dto';
import type { Dish } from './dishes.repository';
import { DishesService } from './dishes.service';
export declare class DishesController {
    private readonly dishes;
    constructor(dishes: DishesService);
    findAll(restaurantId?: number): Promise<Dish[]>;
    findOne(id: number): Promise<Dish>;
    create(req: Request & {
        user: AuthUser;
    }, dto: CreateDishDto): Promise<Dish>;
    update(req: Request & {
        user: AuthUser;
    }, id: number, dto: UpdateDishDto): Promise<Dish>;
}
