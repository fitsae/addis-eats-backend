import type { JwtService } from '@nestjs/jwt';
import type { Socket } from 'socket.io';
import type { AuthUser } from '../auth/jwt.strategy';
export declare function verifySocketToken(jwt: JwtService, client: Socket): Promise<AuthUser | null>;
