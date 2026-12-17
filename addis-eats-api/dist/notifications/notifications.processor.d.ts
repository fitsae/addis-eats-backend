import { WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { type UserRepository } from '../auth/user.repository';
import { CatalogRepository } from '../catalog/catalog.repository';
import { type MailerService } from '../mail/mailer.interface';
import { type SendMarkStore } from './send-mark.store';
import type { OrderPlacedPayload } from './notifications.service';
export declare class NotificationsProcessor extends WorkerHost {
    private readonly mailer;
    private readonly users;
    private readonly catalog;
    private readonly appUrl;
    private readonly marks;
    private readonly logger;
    constructor(mailer: MailerService, users: UserRepository, catalog: CatalogRepository, appUrl: string, marks: SendMarkStore);
    process(job: Job<OrderPlacedPayload>): Promise<void>;
    private send;
    onCompleted(job: Job): void;
    onFailed(job: Job | undefined, err: Error): void;
}
