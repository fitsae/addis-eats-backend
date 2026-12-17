"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const request_context_1 = require("../request-context");
function extractStatus(exception) {
    if (exception instanceof common_1.HttpException) {
        const s = exception.getStatus();
        if (s !== 500)
            return s;
        const cause = exception.cause;
        const fromCause = extractStatus(cause);
        return fromCause !== common_1.HttpStatus.INTERNAL_SERVER_ERROR ? fromCause : s;
    }
    if (typeof exception === 'object' && exception !== null) {
        const e = exception;
        if (e.type === 'entity.too.large')
            return 413;
        if (typeof e.status === 'number' && e.status >= 400 && e.status < 600) {
            return e.status;
        }
        if (typeof e.statusCode === 'number' &&
            e.statusCode >= 400 &&
            e.statusCode < 600) {
            return e.statusCode;
        }
    }
    return common_1.HttpStatus.INTERNAL_SERVER_ERROR;
}
let AllExceptionsFilter = class AllExceptionsFilter {
    logger = new common_1.Logger('ExceptionFilter');
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const req = ctx.getRequest();
        const res = ctx.getResponse();
        const status = extractStatus(exception);
        const body = exception instanceof common_1.HttpException ? exception.getResponse() : undefined;
        let message = 'Internal server error';
        let error = status === 413
            ? 'Payload Too Large'
            : (common_1.HttpStatus[status] ?? 'Internal Server Error');
        if (typeof body === 'string')
            message = body;
        else if (body && typeof body === 'object') {
            const b = body;
            if (typeof b.message === 'string' || Array.isArray(b.message)) {
                message = b.message;
            }
            if (typeof b.error === 'string')
                error = b.error;
        }
        else if (exception instanceof Error && status < 500) {
            message = exception.message;
        }
        const requestId = req.requestId ??
            (0, request_context_1.currentReqId)() ??
            (typeof req.headers['x-request-id'] === 'string'
                ? req.headers['x-request-id']
                : '') ??
            '';
        const path = (req.originalUrl ?? req.url ?? '').split('?')[0];
        if (status >= 500) {
            this.logger.error({
                reqId: requestId,
                statusCode: status,
                path,
                msg: 'request failed',
                err: exception instanceof Error ? exception.message : String(exception),
                stack: exception instanceof Error ? exception.stack : undefined,
            });
        }
        else {
            this.logger.warn({
                reqId: requestId,
                statusCode: status,
                path,
                msg: 'request rejected',
            });
        }
        res.status(status).json({
            statusCode: status,
            error,
            message,
            path,
            timestamp: new Date().toISOString(),
            requestId,
        });
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=all-exceptions.filter.js.map