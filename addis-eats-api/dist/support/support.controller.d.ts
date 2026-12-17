import { CreateSupportMessageDto } from './dto/create-support-message.dto';
import { type SupportMessage, SupportService } from './support.service';
export declare class SupportController {
    private readonly support;
    constructor(support: SupportService);
    create(dto: CreateSupportMessageDto): {
        id: number;
        status: 'PENDING_TRIAGE';
    };
    find(id: number): SupportMessage;
}
