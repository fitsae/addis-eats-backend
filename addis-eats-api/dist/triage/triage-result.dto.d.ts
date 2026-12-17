export declare const CATEGORIES: readonly ["billing", "delivery", "food_quality", "account", "other"];
export type Category = (typeof CATEGORIES)[number];
export declare class TriageResultDto {
    category: Category;
    confidence: number;
}
