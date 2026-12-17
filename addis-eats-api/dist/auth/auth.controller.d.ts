import type { Request } from 'express';
import { AuthService, type PublicUser, type TokenPair } from './auth.service';
import { LoginDto, RefreshDto, RegisterDto } from './dto/auth.dto';
import type { AuthUser } from './jwt.strategy';
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(dto: RegisterDto): Promise<PublicUser>;
    login(dto: LoginDto): Promise<TokenPair>;
    refresh(dto: RefreshDto): Promise<TokenPair>;
    me(req: Request & {
        user: AuthUser;
    }): AuthUser;
    logout(): void;
}
