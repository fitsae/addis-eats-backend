import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CatalogRepository } from '../../catalog/catalog.repository';
export declare class ImageTargetGuard implements CanActivate {
    private readonly catalog;
    private readonly reflector;
    constructor(catalog: CatalogRepository, reflector: Reflector);
    canActivate(context: ExecutionContext): boolean;
}
