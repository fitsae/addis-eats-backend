"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckPolicy = exports.POLICY_ACTION_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.POLICY_ACTION_KEY = 'policyAction';
const CheckPolicy = (action) => (0, common_1.SetMetadata)(exports.POLICY_ACTION_KEY, action);
exports.CheckPolicy = CheckPolicy;
//# sourceMappingURL=check-policy.decorator.js.map