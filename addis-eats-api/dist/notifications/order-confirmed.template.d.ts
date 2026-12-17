export interface OrderLine {
    name: string;
    priceSantim: number;
}
export interface ConfirmationView {
    orderId: number;
    restaurantName: string;
    lines: OrderLine[];
    totalSantim: number;
    link: string;
}
export declare function confirmationSubject(v: ConfirmationView): string;
export declare function confirmationText(v: ConfirmationView): string;
export declare function confirmationHtml(v: ConfirmationView): string;
