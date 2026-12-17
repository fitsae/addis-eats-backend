import { OnModuleInit } from '@nestjs/common';
import { User } from './user';
export declare const USER_REPOSITORY = "USER_REPOSITORY";
export interface UserRepository {
    findByEmail(email: string): Promise<User | undefined>;
    findById(id: string): Promise<User | undefined>;
    create(user: User): Promise<User>;
    setRefreshHash(id: string, refreshHash: string | null): Promise<void>;
}
export declare class InMemoryUserRepository implements UserRepository, OnModuleInit {
    private readonly users;
    onModuleInit(): Promise<void>;
    findByEmail(email: string): Promise<User | undefined>;
    findById(id: string): Promise<User | undefined>;
    create(user: User): Promise<User>;
    setRefreshHash(id: string, refreshHash: string | null): Promise<void>;
}
