"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggingInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const request_context_1 = require("../request-context");
let LoggingInterceptor = class LoggingInterceptor {
    logger = new common_1.Logger('HTTP');
    intercept(context, next) {
        const http = context.switchToHttp();
        const req = http.getRequest();
        const res = http.getResponse();
        const reqId = (0, request_context_1.currentReqId)() ??
            req.requestId ??
            (typeof req.headers['x-request-id'] === 'string'
                ? req.headers['x-request-id']
                : undefined);
        if (req.user?.id)
            (0, request_context_1.setContextUser)(req.user.id);
        const started = Date.now();
        const path = (req.originalUrl ?? req.url ?? '').split('?')[0];
        this.logger.log({
            reqId,
            msg: 'request',
            method: req.method,
            url: path,
            userId: req.user?.id,
        });
        return next.handle().pipe((0, rxjs_1.finalize)(() => {
            this.logger.log({
                reqId,
                msg: 'response',
                method: req.method,
                url: path,
                statusCode: res.statusCode,
                durationMs: Date.now() - started,
                userId: req.user?.id,
            });
        }));
    }
};
exports.LoggingInterceptor = LoggingInterceptor;
exports.LoggingInterceptor = LoggingInterceptor = __decorate([
    (0, common_1.Injectable)()
], LoggingInterceptor);
//# sourceMappingURL=logging.interceptor.js.map