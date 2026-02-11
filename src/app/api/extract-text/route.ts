import { NextRequest, NextResponse } from 'next/server';
import { extractQuoteDataWithGroq } from '@/lib/groq';

export async function POST(req: NextRequest) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: 'No text provided' }, { status: 400 });
        }

        // Send to Groq
        const groqData = await extractQuoteDataWithGroq(text);

        return NextResponse.json(groqData);
    } catch (error: any) {
        console.error('API Error [extract-text]:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
