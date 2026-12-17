import { MailOutbox } from '../mail/mail-outbox';
export declare class DevMailController {
    private readonly outbox;
    constructor(outbox: MailOutbox);
    list(): {
        to: string;
        subject: string;
        html: string;
        text: string;
        idempotencyKey: string;
    }[];
}
