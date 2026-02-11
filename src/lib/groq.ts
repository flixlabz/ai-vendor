import Groq from 'groq-sdk';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export const extractQuoteDataWithGroq = async (text: string) => {
    try {
        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: "You are a specialized data extraction AI. Extract quotation information into clean JSON. Return ONLY the JSON object."
                },
                {
                    role: "user",
                    content: `
                        Extract quotation information from the following text (from an email or WhatsApp).
                        Return a JSON object with the following structure:
                        {
                          "vendor_name": "string",
                          "quote_date": "YYYY-MM-DD",
                          "total_amount": number,
                          "currency": "string",
                          "brief_summary": "string"
                        }

                        Notes:
                        - If year is missing in quote_date, assume the current year (2026).
                        - Ensure total_amount is a number (no commas or currency symbols).
                        - brief_summary should describe the items quoted.

                        Text:
                        ${text}
                    `
                }
            ],
            response_format: { type: "json_object" }
        });

        const content = response.choices[0].message.content;
        if (!content) throw new Error("No content received from Groq");

        return JSON.parse(content);
    } catch (error) {
        console.error("Groq Error Details:", error);
        throw error;
    }
};
