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
exports.TriageResultDto = exports.CATEGORIES = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
exports.CATEGORIES = [
    'billing',
    'delivery',
    'food_quality',
    'account',
    'other',
];
class TriageResultDto {
    category;
    confidence;
    static _OPENAPI_METADATA_FACTORY() {
        return { category: { required: true, enum: ["delivery", "billing", "food_quality", "account", "other"], enum: exports.CATEGORIES }, confidence: { required: true, type: () => Number, minimum: 0, maximum: 1 } };
    }
}
exports.TriageResultDto = TriageResultDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'delivery', enum: exports.CATEGORIES }),
    (0, class_validator_1.IsIn)(exports.CATEGORIES),
    __metadata("design:type", String)
], TriageResultDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0.91, minimum: 0, maximum: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], TriageResultDto.prototype, "confidence", void 0);
//# sourceMappingURL=triage-result.dto.js.map