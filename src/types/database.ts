export interface Quote {
    id: number;
    created_at: string;
    vendor_name: string;
    quote_date: string;
    total_amount: number;
    currency: string;
    description: string | null;
    file_url: string | null;
}

export type QuoteInsert = Omit<Quote, 'id' | 'created_at'>;
export type QuoteUpdate = Partial<QuoteInsert>;
