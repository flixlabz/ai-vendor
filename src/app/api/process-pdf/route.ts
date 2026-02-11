import { NextRequest, NextResponse } from 'next/server';
// @ts-ignore
import pdf from 'pdf-parse/lib/pdf-parse.js';

import { extractQuoteDataWithGroq } from '@/lib/groq';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Extract text from PDF
        const pdfData = await pdf(buffer);
        const extractedText = pdfData.text;

        if (!extractedText) {
            return NextResponse.json({ error: 'Failed to extract text from PDF' }, { status: 400 });
        }

        // Send to Groq
        const groqData = await extractQuoteDataWithGroq(extractedText);

        return NextResponse.json(groqData);
    } catch (error: any) {
        console.error('API Error [process-pdf]:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
