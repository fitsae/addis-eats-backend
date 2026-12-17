"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnthropicAiService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("../config/config");
let AnthropicAiService = class AnthropicAiService {
    async complete(request) {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
                'x-api-key': config_1.config.AI_API_KEY ?? '',
                'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({
                model: config_1.config.AI_MODEL,
                max_tokens: request.maxTokens,
                system: request.system,
                messages: [{ role: 'user', content: request.user }],
            }),
            signal: AbortSignal.timeout(request.timeoutMs),
        });
        if (!res.ok) {
            throw new Error(`provider responded ${res.status}`);
        }
        const data = (await res.json());
        const text = data.content
            .filter((block) => block.type === 'text')
            .map((block) => block.text ?? '')
            .join('');
        return {
            text,
            inputTokens: data.usage.input_tokens,
            outputTokens: data.usage.output_tokens,
        };
    }
};
exports.AnthropicAiService = AnthropicAiService;
exports.AnthropicAiService = AnthropicAiService = __decorate([
    (0, common_1.Injectable)()
], AnthropicAiService);
//# sourceMappingURL=anthropic-ai.service.js.map