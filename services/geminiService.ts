
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (businessData: any, query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are an expert AI Echelon Strategic Consultant. 
        Context of current enterprise data: ${JSON.stringify(businessData)}
        User Query: ${query}
        
        Provide professional, high-level, actionable, and data-driven executive responses. 
        If asking for marketing ideas, be innovative and premium. 
        If asking for data analysis, be rigorous and precise.
      `,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I couldn't process that business insight right now.";
  }
};

export const getInventoryForecast = async (inventory: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this enterprise inventory data and tell me which 3 items need restocking soon and why: ${JSON.stringify(inventory)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              itemName: { type: Type.STRING },
              reason: { type: Type.STRING },
              urgency: { type: Type.STRING, description: 'High, Medium, or Low' }
            },
            required: ['itemName', 'reason', 'urgency']
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Forecast Error:", error);
    return [];
  }
};

export const generateSalesSummary = async (sales: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide an executive summary of the following enterprise transactions and suggest one strategic area of optimization: ${JSON.stringify(sales)}`,
    });
    return response.text;
  } catch (error) {
    return "Error generating sales summary.";
  }
};

export const generateCustomerOutreach = async (customer: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a premium and sophisticated re-engagement communication for this key client: ${JSON.stringify(customer)}. Focus on their exclusive status and offer a tailored incentive.`,
    });
    return response.text;
  } catch (error) {
    return "Error drafting communication.";
  }
};
