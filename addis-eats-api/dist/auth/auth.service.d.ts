import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { type UserRepository } from './user.repository';
export interface TokenPair {
    accessToken: string;
    refreshToken: string;
}
export interface PublicUser {
    id: string;
    name?: string;
    email: string;
    roles: string[];
}
export declare class AuthService {
    private readonly users;
    private readonly jwt;
    private readonly config;
    constructor(users: UserRepository, jwt: JwtService, config: ConfigService);
    register(dto: RegisterDto): Promise<PublicUser>;
    login(dto: LoginDto): Promise<TokenPair>;
    refresh(refreshToken: string): Promise<TokenPair>;
    private issueTokens;
    private refreshSecret;
    private refreshTtl;
}
