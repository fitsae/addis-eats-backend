import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { OrderPolicy } from './order.policy';
import { OrdersService } from './orders.service';
export declare class OrderPolicyGuard implements CanActivate {
    private readonly reflector;
    private readonly orders;
    private readonly policy;
    constructor(reflector: Reflector, orders: OrdersService, policy: OrderPolicy);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
