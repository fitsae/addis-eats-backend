"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TriageModule = void 0;
const common_1 = require("@nestjs/common");
const ai_module_1 = require("../ai/ai.module");
const prompt_loader_1 = require("./prompt.loader");
const triage_service_1 = require("./triage.service");
let TriageModule = class TriageModule {
};
exports.TriageModule = TriageModule;
exports.TriageModule = TriageModule = __decorate([
    (0, common_1.Module)({
        imports: [ai_module_1.AiModule],
        providers: [triage_service_1.TriageService, { provide: prompt_loader_1.PROMPT_TEXT, useFactory: prompt_loader_1.loadPrompt }],
        exports: [triage_service_1.TriageService],
    })
], TriageModule);
//# sourceMappingURL=triage.module.js.map