export declare class ErrorResponseDto {
    statusCode: number;
    error: string;
    message: string | string[];
    path: string;
    timestamp: string;
    requestId: string;
}
export declare class DishDto {
    id: number;
    restaurantId: number;
    name: string;
    priceSantim: number;
}
export declare class RestaurantDto {
    id: number;
    name: string;
}
export declare class OrderDto {
    id: number;
    customerId: string;
    restaurantId: number;
    courierId?: string;
    status: string;
    totalSantim: number;
}
export declare class PublicUserDto {
    id: string;
    name: string;
    email: string;
    roles: string[];
}
export declare class TokenPairDto {
    accessToken: string;
    refreshToken: string;
}
export declare class AuthUserDto {
    id: string;
    roles: string[];
    restaurantId?: number;
}
export declare class SupportMessageAcceptedDto {
    id: number;
    status: 'PENDING_TRIAGE';
}
export declare class SupportMessageDto {
    id: number;
    name: string;
    phone: string;
    message: string;
    status: string;
    category?: string;
    confidence?: number;
    reason?: string;
    createdAt: string;
}
export declare class ImageUploadResponseDto {
    imageKey: string;
    thumbKey: string;
}
export declare class MaintenanceSweepDto {
    queued: true;
    jobId: string;
}
export declare class DevMailDto {
    to: string;
    subject: string;
    html: string;
    text: string;
    idempotencyKey: string;
}
export declare class OkResponseDto {
    ok: boolean;
    message?: string;
}
export declare class AreaResponseDto {
    area: string;
}
export declare class BlockResponseDto {
    blockedMs: number;
}
export declare class OffloadResponseDto {
    spunMs: number;
}
export declare class SlowResponseDto {
    waitedMs: number;
}
