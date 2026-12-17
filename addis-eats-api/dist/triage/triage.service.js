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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var TriageService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TriageService = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const config_1 = require("../config/config");
const ai_interface_1 = require("../ai/ai.interface");
const prompt_loader_1 = require("./prompt.loader");
const triage_result_dto_1 = require("./triage-result.dto");
class TimeoutError extends Error {
}
const PHONE = /(\+251|0)9\d{8}/g;
function fallback(reason) {
    return { status: 'fallback', category: 'other', confidence: 0, reason };
}
function withTimeout(promise, ms) {
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new TimeoutError('timeout')), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
let TriageService = TriageService_1 = class TriageService {
    ai;
    prompt;
    logger = new common_1.Logger(TriageService_1.name);
    constructor(ai, prompt) {
        this.ai = ai;
        this.prompt = prompt;
    }
    async classify(message) {
        const started = Date.now();
        const timeoutMs = config_1.config.AI_TIMEOUT_MS;
        const maxTokens = config_1.config.AI_MAX_TOKENS;
        const userText = message.replace(PHONE, '[phone]');
        let verdict;
        let inputTokens = 0;
        let outputTokens = 0;
        try {
            const reply = await withTimeout(this.ai.complete({
                system: this.prompt,
                user: userText,
                maxTokens,
                timeoutMs,
            }), timeoutMs);
            inputTokens = reply.inputTokens;
            outputTokens = reply.outputTokens;
            verdict = await this.parse(reply.text);
        }
        catch (err) {
            verdict = fallback(err instanceof TimeoutError ? 'timeout' : 'provider_error');
        }
        const latencyMs = Date.now() - started;
        this.logger.log(`triage status=${verdict.status} reason=${verdict.reason ?? 'none'} category=${verdict.category} ` +
            `latency=${latencyMs}ms input_tokens=${inputTokens} output_tokens=${outputTokens}`);
        return { ...verdict, latencyMs, inputTokens, outputTokens };
    }
    async parse(text) {
        let data;
        try {
            data = JSON.parse(text.trim());
        }
        catch {
            return fallback('not_json');
        }
        const dto = (0, class_transformer_1.plainToInstance)(triage_result_dto_1.TriageResultDto, data);
        const errors = await (0, class_validator_1.validate)(dto, {
            whitelist: true,
            forbidNonWhitelisted: true,
        });
        if (errors.length > 0) {
            return fallback('invalid_output');
        }
        return {
            status: 'classified',
            category: dto.category,
            confidence: dto.confidence,
        };
    }
};
exports.TriageService = TriageService;
exports.TriageService = TriageService = TriageService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(ai_interface_1.AI_SERVICE)),
    __param(1, (0, common_1.Inject)(prompt_loader_1.PROMPT_TEXT)),
    __metadata("design:paramtypes", [Object, String])
], TriageService);
//# sourceMappingURL=triage.service.js.map