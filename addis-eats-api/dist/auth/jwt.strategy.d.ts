import { ConfigService } from '@nestjs/config';
import { Strategy } from 'passport-jwt';
export interface AccessPayload {
    sub: string;
    roles: string[];
    restaurantId?: number;
}
export interface AuthUser {
    id: string;
    roles: string[];
    restaurantId?: number;
}
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    constructor(config: ConfigService);
    validate(payload: AccessPayload): AuthUser;
}
export {};
