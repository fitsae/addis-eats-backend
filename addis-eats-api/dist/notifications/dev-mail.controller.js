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
exports.DevMailController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const public_decorator_1 = require("../auth/public.decorator");
const config_1 = require("../config/config");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const format_1 = require("../mail/format");
const mail_outbox_1 = require("../mail/mail-outbox");
let DevMailController = class DevMailController {
    outbox;
    constructor(outbox) {
        this.outbox = outbox;
    }
    list() {
        if (config_1.config.NODE_ENV !== 'development') {
            throw new common_1.NotFoundException();
        }
        return this.outbox.all().map((m) => ({
            to: (0, format_1.maskEmail)(m.to),
            subject: m.subject,
            html: m.html,
            text: m.text,
            idempotencyKey: m.idempotencyKey,
        }));
    }
};
exports.DevMailController = DevMailController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'List console-mailed messages (development only)' }),
    (0, swagger_1.ApiOkResponse)({
        type: api_models_dto_1.DevMailDto,
        isArray: true,
        description: 'Messages, oldest first.',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Not available outside development.',
    }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DevMailController.prototype, "list", null);
exports.DevMailController = DevMailController = __decorate([
    (0, swagger_1.ApiTags)('dev'),
    (0, common_1.Controller)('dev/mails'),
    __metadata("design:paramtypes", [mail_outbox_1.MailOutbox])
], DevMailController);
//# sourceMappingURL=dev-mail.controller.js.map