export declare const IMAGE_TARGET_KEY = "imageTarget";
export type ImageTargetKind = 'restaurant' | 'dish';
export declare const ImageTarget: (kind: ImageTargetKind) => import("@nestjs/common").CustomDecorator<string>;
