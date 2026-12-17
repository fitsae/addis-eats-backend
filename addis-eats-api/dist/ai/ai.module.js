"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("../config/config");
const ai_interface_1 = require("./ai.interface");
const anthropic_ai_service_1 = require("./anthropic-ai.service");
const fake_ai_service_1 = require("./fake-ai.service");
let AiModule = class AiModule {
};
exports.AiModule = AiModule;
exports.AiModule = AiModule = __decorate([
    (0, common_1.Module)({
        providers: [
            fake_ai_service_1.FakeAiService,
            anthropic_ai_service_1.AnthropicAiService,
            {
                provide: ai_interface_1.AI_SERVICE,
                inject: [fake_ai_service_1.FakeAiService, anthropic_ai_service_1.AnthropicAiService],
                useFactory: (fake, real) => {
                    const log = new common_1.Logger('AiModule');
                    if (config_1.config.AI_API_KEY) {
                        log.log('AI provider: anthropic');
                        return real;
                    }
                    log.warn('AI provider: fake (AI_API_KEY not set)');
                    return fake;
                },
            },
        ],
        exports: [ai_interface_1.AI_SERVICE],
    })
], AiModule);
//# sourceMappingURL=ai.module.js.map