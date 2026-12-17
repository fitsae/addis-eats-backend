import { ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard, type ThrottlerLimitDetail } from '@nestjs/throttler';
export declare class AppThrottlerGuard extends ThrottlerGuard {
    canActivate(context: ExecutionContext): Promise<boolean>;
    protected throwThrottlingException(context: ExecutionContext, detail: ThrottlerLimitDetail): Promise<void>;
}
