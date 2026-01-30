
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class GeminiService {
  async chat(message: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[]) {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const maxRetries = 3;
    let retryCount = 0;

    while (retryCount <= maxRetries) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [
            ...history,
            { role: 'user', parts: [{ text: message }] }
          ],
          config: {
            systemInstruction: SYSTEM_PROMPT,
            temperature: 0.7,
          }
        });

        return response.text || "I'm sorry, I couldn't process that request.";
      } catch (error: any) {
        const errorMsg = error?.message || "";
        const isQuotaError = errorMsg.includes("429") || errorMsg.includes("RESOURCE_EXHAUSTED") || errorMsg.includes("quota");

        if (isQuotaError && retryCount < maxRetries) {
          retryCount++;
          const waitTime = Math.pow(2, retryCount) * 1000 + Math.random() * 1000;
          console.warn(`Quota exceeded. Retrying in ${Math.round(waitTime)}ms... (Attempt ${retryCount}/${maxRetries})`);
          await sleep(waitTime);
          continue;
        }

        if (isQuotaError) {
          return "I've reached my daily cognitive limit (API Quota Exceeded). Please try again in a bit or check your Gemini API billing settings.";
        }

        console.error("Gemini Error:", error);
        return "An error occurred while connecting to the AI brain. Please try again.";
      }
    }
    return "I'm having trouble connecting right now. Please try again later.";
  }
}

export const geminiService = new GeminiService();
