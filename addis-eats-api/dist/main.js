"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const platform_socket_io_1 = require("@nestjs/platform-socket.io");
const helmet_1 = __importDefault(require("helmet"));
const nestjs_pino_1 = require("nestjs-pino");
const app_module_1 = require("./app.module");
const config_1 = require("./config/config");
const all_exceptions_filter_1 = require("./common/filters/all-exceptions.filter");
const swagger_setup_1 = require("./swagger.setup");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        bufferLogs: true,
        bodyParser: false,
    });
    app.useLogger(app.get(nestjs_pino_1.Logger));
    app.use((0, helmet_1.default)({
        contentSecurityPolicy: false,
        hsts: { maxAge: 31536000, includeSubDomains: true },
    }));
    app.useBodyParser('json', { limit: '10kb' });
    app.useBodyParser('urlencoded', { limit: '10kb', extended: true });
    const origins = config_1.config.CORS_ORIGINS.split(',')
        .map((o) => o.trim())
        .filter(Boolean);
    app.enableCors({
        origin: origins,
        credentials: true,
        methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'x-request-id'],
    });
    app.useWebSocketAdapter(new platform_socket_io_1.IoAdapter(app));
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter());
    const document = (0, swagger_setup_1.setupSwagger)(app);
    (0, node_fs_1.writeFileSync)((0, node_path_1.resolve)(process.cwd(), 'openapi.json'), `${JSON.stringify(document, null, 2)}\n`, 'utf8');
    app.enableShutdownHooks();
    const exportOnly = process.argv.includes('--export-only') || process.env.NODE_ENV === 'docs';
    if (exportOnly) {
        await app.close();
        process.exit(0);
    }
    await app.listen(config_1.config.PORT);
}
void bootstrap();
//# sourceMappingURL=main.js.map