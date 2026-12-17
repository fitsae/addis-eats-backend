"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageTargetGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const catalog_repository_1 = require("../../catalog/catalog.repository");
const image_target_decorator_1 = require("../image-target.decorator");
let ImageTargetGuard = class ImageTargetGuard {
    catalog;
    reflector;
    constructor(catalog, reflector) {
        this.catalog = catalog;
        this.reflector = reflector;
    }
    canActivate(context) {
        const kind = this.reflector.getAllAndOverride(image_target_decorator_1.IMAGE_TARGET_KEY, [context.getHandler(), context.getClass()]);
        if (!kind) {
            return true;
        }
        const req = context
            .switchToHttp()
            .getRequest();
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) {
            throw new common_1.NotFoundException(`${kind} not found`);
        }
        const target = this.catalog.find(kind, id);
        if (!target) {
            throw new common_1.NotFoundException(`${kind} not found`);
        }
        const user = req.user;
        if (!user) {
            return false;
        }
        const isStaff = user.roles.includes('staff');
        if (!isStaff && user.restaurantId !== target.restaurantId) {
            throw new common_1.ForbiddenException('You can only change images for your own restaurant');
        }
        return true;
    }
};
exports.ImageTargetGuard = ImageTargetGuard;
exports.ImageTargetGuard = ImageTargetGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [catalog_repository_1.CatalogRepository,
        core_1.Reflector])
], ImageTargetGuard);
//# sourceMappingURL=image-target.guard.js.map