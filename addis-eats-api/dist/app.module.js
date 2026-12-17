"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const event_emitter_1 = require("@nestjs/event-emitter");
const schedule_1 = require("@nestjs/schedule");
const core_1 = require("@nestjs/core");
const throttler_1 = require("@nestjs/throttler");
const nestjs_pino_1 = require("nestjs-pino");
const auth_module_1 = require("./auth/auth.module");
const jwt_auth_guard_1 = require("./auth/jwt-auth.guard");
const app_throttler_guard_1 = require("./common/guards/app-throttler.guard");
const roles_guard_1 = require("./common/guards/roles.guard");
const request_id_middleware_1 = require("./common/middleware/request-id.middleware");
const logging_interceptor_1 = require("./common/interceptors/logging.interceptor");
const timeout_interceptor_1 = require("./common/interceptors/timeout.interceptor");
const dishes_module_1 = require("./dishes/dishes.module");
const gateway_module_1 = require("./gateway/gateway.module");
const images_module_1 = require("./images/images.module");
const logger_config_1 = require("./logger.config");
const maintenance_module_1 = require("./maintenance/maintenance.module");
const monitoring_module_1 = require("./monitoring/monitoring.module");
const notifications_module_1 = require("./notifications/notifications.module");
const order_policy_guard_1 = require("./orders/order-policy.guard");
const orders_module_1 = require("./orders/orders.module");
const probe_module_1 = require("./probe/probe.module");
const queue_module_1 = require("./queue/queue.module");
const restaurants_module_1 = require("./restaurants/restaurants.module");
const support_module_1 = require("./support/support.module");
const config_2 = require("./config/config");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(request_id_middleware_1.RequestIdMiddleware).forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true, load: [() => config_2.config] }),
            event_emitter_1.EventEmitterModule.forRoot(),
            schedule_1.ScheduleModule.forRoot(),
            nestjs_pino_1.LoggerModule.forRoot((0, logger_config_1.loggerOptions)()),
            throttler_1.ThrottlerModule.forRoot([{ name: 'default', ttl: 60000, limit: 300 }]),
            queue_module_1.QueueModule,
            monitoring_module_1.MonitoringModule,
            auth_module_1.AuthModule,
            notifications_module_1.NotificationsModule,
            orders_module_1.OrdersModule,
            gateway_module_1.GatewayModule,
            images_module_1.ImagesModule,
            restaurants_module_1.RestaurantsModule,
            dishes_module_1.DishesModule,
            support_module_1.SupportModule,
            maintenance_module_1.MaintenanceModule,
            probe_module_1.ProbeModule,
        ],
        providers: [
            { provide: core_1.APP_GUARD, useClass: app_throttler_guard_1.AppThrottlerGuard },
            { provide: core_1.APP_GUARD, useClass: jwt_auth_guard_1.JwtAuthGuard },
            { provide: core_1.APP_GUARD, useClass: roles_guard_1.RolesGuard },
            { provide: core_1.APP_GUARD, useClass: order_policy_guard_1.OrderPolicyGuard },
            { provide: core_1.APP_INTERCEPTOR, useClass: logging_interceptor_1.LoggingInterceptor },
            { provide: core_1.APP_INTERCEPTOR, useClass: timeout_interceptor_1.TimeoutInterceptor },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map