"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FakeAiService = void 0;
exports.fakeCategory = fakeCategory;
const common_1 = require("@nestjs/common");
const RULES = [
    [
        'billing',
        ['charge', 'refund', 'payment', 'paid', 'money', 'deduct', 'ክፍያ', 'ገንዘ'],
    ],
    ['delivery', ['late', 'delivery', 'rider', 'courier', 'arriv', 'አልደረሰ']],
    ['food_quality', ['cold', 'stale', 'taste', 'raw', 'dirty', 'ቀዝቃዛ']],
    ['account', ['password', 'log in', 'login', 'account', 'email', 'ይለፍ ቃ']],
];
function fakeCategory(text) {
    const lower = text.toLowerCase();
    for (const [category, words] of RULES) {
        if (words.some((w) => lower.includes(w))) {
            return category;
        }
    }
    return 'other';
}
let FakeAiService = class FakeAiService {
    async complete(request) {
        const text = JSON.stringify({
            category: fakeCategory(request.user),
            confidence: 0.8,
        });
        return {
            text,
            inputTokens: Math.ceil((request.system.length + request.user.length) / 4),
            outputTokens: Math.ceil(text.length / 4),
        };
    }
};
exports.FakeAiService = FakeAiService;
exports.FakeAiService = FakeAiService = __decorate([
    (0, common_1.Injectable)()
], FakeAiService);
//# sourceMappingURL=fake-ai.service.js.map