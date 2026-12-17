"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loggerOptions = loggerOptions;
const node_crypto_1 = require("node:crypto");
const request_context_1 = require("./common/request-context");
function loggerOptions() {
    return {
        pinoHttp: {
            level: process.env.LOG_LEVEL ?? 'info',
            autoLogging: false,
            genReqId: (req, res) => {
                const existing = req.requestId ?? req.id ?? req.headers?.['x-request-id'];
                const id = typeof existing === 'string' && existing ? existing : (0, node_crypto_1.randomUUID)();
                res.setHeader('x-request-id', id);
                return id;
            },
            customProps: () => {
                const reqId = (0, request_context_1.currentReqId)();
                return reqId ? { reqId } : {};
            },
            mixin: () => {
                const reqId = (0, request_context_1.currentReqId)();
                return reqId ? { reqId } : {};
            },
            redact: {
                paths: [
                    'req.headers.authorization',
                    'req.headers.cookie',
                    'res.headers["set-cookie"]',
                    'password',
                    'passwordHash',
                    'hash',
                    'refreshToken',
                    'accessToken',
                    'token',
                    '*.password',
                    '*.passwordHash',
                    '*.refreshToken',
                    '*.accessToken',
                    '*.token',
                    '*.email',
                    '*.phone',
                    'email',
                    'phone',
                ],
                censor: '[redacted]',
            },
            serializers: {
                req: (req) => ({
                    method: req.method,
                    url: (req.url ?? '').split('?')[0],
                }),
                res: (res) => ({ statusCode: res.statusCode }),
            },
        },
    };
}
//# sourceMappingURL=logger.config.js.map