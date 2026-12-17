export interface SeedUser {
    id: string;
    email: string;
    password: string;
    roles: string[];
    restaurantId?: number;
}
export declare function seedUsers(): SeedUser[];
