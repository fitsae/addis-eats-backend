import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { type OrderStatusChanged } from '../orders/order.events';
import { OrderPolicy } from '../orders/order.policy';
import { OrdersService } from '../orders/orders.service';
export declare class OrdersGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly jwt;
    private readonly orders;
    private readonly policy;
    server: Server;
    private readonly logger;
    constructor(jwt: JwtService, orders: OrdersService, policy: OrderPolicy);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): void;
    watchOrder(client: Socket, body: {
        orderId: number;
    }): Promise<{
        ok: true;
        orderId: number;
        status: string;
    }>;
    onStatusChanged(event: OrderStatusChanged): void;
}
