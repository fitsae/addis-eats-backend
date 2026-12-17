import type { MailMessage, MailerService } from './mailer.interface';
export declare class BrokenMailerService implements MailerService {
    send(_message: MailMessage): Promise<void>;
}
