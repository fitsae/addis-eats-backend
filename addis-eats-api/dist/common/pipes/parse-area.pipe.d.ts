import { ArgumentMetadata, PipeTransform } from '@nestjs/common';
export declare const AREAS: readonly ["bole", "kirkos", "yeka", "arada"];
export type Area = (typeof AREAS)[number];
export declare class ParseAreaPipe implements PipeTransform<unknown, Area> {
    transform(value: unknown, _metadata: ArgumentMetadata): Area;
}
