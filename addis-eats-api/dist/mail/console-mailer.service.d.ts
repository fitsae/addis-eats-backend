import { MailOutbox } from './mail-outbox';
import type { MailMessage, MailerService } from './mailer.interface';
export declare class ConsoleMailerService implements MailerService {
    private readonly outbox;
    private readonly dir;
    constructor(outbox: MailOutbox);
    send(message: MailMessage): Promise<void>;
}
