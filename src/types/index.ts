export interface Quote {
    id: number;
    created_at: string;
    vendor_name: string;
    quote_date: string;
    total_amount: number;
    currency: string;
    description: string;
    file_url: string;
}

export type QuoteInsert = Omit<Quote, 'id' | 'created_at'>;
