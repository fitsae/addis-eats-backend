export type TargetKind = 'restaurant' | 'dish';
export interface ImageTarget {
    kind: TargetKind;
    id: number;
    restaurantId: number;
    imageKey?: string;
    thumbKey?: string;
}
export interface RestaurantInfo {
    id: number;
    name: string;
}
export interface DishInfo {
    id: number;
    restaurantId: number;
    name: string;
    priceSantim: number;
}
export declare class CatalogRepository {
    private readonly targets;
    private readonly restaurants;
    private readonly dishes;
    constructor();
    find(kind: TargetKind, id: number): ImageTarget | undefined;
    restaurant(id: number): RestaurantInfo | undefined;
    allRestaurants(): RestaurantInfo[];
    dish(id: number): DishInfo | undefined;
    setImages(kind: TargetKind, id: number, keys: {
        imageKey: string;
        thumbKey: string;
    }): Promise<{
        imageKey?: string;
        thumbKey?: string;
    }>;
}
