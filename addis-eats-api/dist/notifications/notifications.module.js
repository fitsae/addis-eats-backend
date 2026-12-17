"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const config_1 = require("../config/config");
const auth_module_1 = require("../auth/auth.module");
const catalog_module_1 = require("../catalog/catalog.module");
const broken_mailer_service_1 = require("../mail/broken-mailer.service");
const console_mailer_service_1 = require("../mail/console-mailer.service");
const mail_outbox_1 = require("../mail/mail-outbox");
const mailer_interface_1 = require("../mail/mailer.interface");
const queue_names_1 = require("../queue/queue.names");
const dev_mail_controller_1 = require("./dev-mail.controller");
const notification_tokens_1 = require("./notification.tokens");
const notifications_processor_1 = require("./notifications.processor");
const notifications_service_1 = require("./notifications.service");
const send_mark_store_1 = require("./send-mark.store");
let NotificationsModule = class NotificationsModule {
};
exports.NotificationsModule = NotificationsModule;
exports.NotificationsModule = NotificationsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            auth_module_1.AuthModule,
            catalog_module_1.CatalogModule,
            bullmq_1.BullModule.registerQueue({
                name: queue_names_1.NOTIFICATIONS_QUEUE,
                defaultJobOptions: queue_names_1.RETRY_OPTIONS,
            }),
        ],
        controllers: [dev_mail_controller_1.DevMailController],
        providers: [
            notifications_service_1.NotificationsService,
            notifications_processor_1.NotificationsProcessor,
            mail_outbox_1.MailOutbox,
            send_mark_store_1.RedisSendMarkStore,
            { provide: send_mark_store_1.MARK_STORE, useExisting: send_mark_store_1.RedisSendMarkStore },
            { provide: notification_tokens_1.APP_URL, useValue: config_1.config.APP_URL },
            {
                provide: mailer_interface_1.MAILER,
                inject: [mail_outbox_1.MailOutbox],
                useFactory: (outbox) => config_1.config.MAILER === 'broken'
                    ? new broken_mailer_service_1.BrokenMailerService()
                    : new console_mailer_service_1.ConsoleMailerService(outbox),
            },
        ],
        exports: [notifications_service_1.NotificationsService],
    })
], NotificationsModule);
//# sourceMappingURL=notifications.module.js.map