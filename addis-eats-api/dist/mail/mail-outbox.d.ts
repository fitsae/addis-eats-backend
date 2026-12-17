import type { MailMessage } from './mailer.interface';
export declare class MailOutbox {
    private readonly messages;
    add(message: MailMessage): void;
    all(): MailMessage[];
}
