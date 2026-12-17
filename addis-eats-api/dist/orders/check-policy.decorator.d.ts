import type { OrderAction } from './order.policy';
export declare const POLICY_ACTION_KEY = "policyAction";
export declare const CheckPolicy: (action: OrderAction) => import("@nestjs/common").CustomDecorator<string>;
