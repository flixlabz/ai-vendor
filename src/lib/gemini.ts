import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
  generationConfig: {
    responseMimeType: "application/json",
  },
});

export const extractQuoteData = async (text: string) => {
  try {
    const prompt = `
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
      - If year is missing in quote_date, assume the current year (2025).
      - ensure total_amount is a number (no commas or currency symbols inside the number).
      - brief_summary should describe the items quoted.

      Text:
      ${text}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return JSON.parse(response.text());
  } catch (error) {
    console.error("Gemini Error Details:", error);
    throw error;
  }
};
