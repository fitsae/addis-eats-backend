"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParseAreaPipe = exports.AREAS = void 0;
const common_1 = require("@nestjs/common");
exports.AREAS = ['bole', 'kirkos', 'yeka', 'arada'];
let ParseAreaPipe = class ParseAreaPipe {
    transform(value, _metadata) {
        const normalized = typeof value === 'string' ? value.trim().toLowerCase() : '';
        if (!exports.AREAS.includes(normalized)) {
            throw new common_1.BadRequestException(`area must be one of: ${exports.AREAS.join(', ')}`);
        }
        return normalized;
    }
};
exports.ParseAreaPipe = ParseAreaPipe;
exports.ParseAreaPipe = ParseAreaPipe = __decorate([
    (0, common_1.Injectable)()
], ParseAreaPipe);
//# sourceMappingURL=parse-area.pipe.js.map