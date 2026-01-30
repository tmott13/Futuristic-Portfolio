
import { GoogleGenAI } from "@google/genai";

export interface ImageResult {
  url: string | null;
  error?: string;
  isQuotaExceeded?: boolean;
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class ImageService {
  private async executeWithRetry(fn: () => Promise<ImageResult>): Promise<ImageResult> {
    const maxRetries = 2;
    let retryCount = 0;

    while (retryCount <= maxRetries) {
      const result = await fn();
      if (!result.isQuotaExceeded) return result;
      
      if (retryCount < maxRetries) {
        retryCount++;
        const waitTime = Math.pow(2, retryCount) * 2000;
        await sleep(waitTime);
        continue;
      }
      return result;
    }
    return { url: null, error: "Maximum retries reached." };
  }

  async generateLogo(name: string): Promise<ImageResult> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    return this.executeWithRetry(async () => {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [
              {
                text: `A futuristic, professional minimalist brand logo for a senior software engineer named "${name}". The design should feature a subtle shield or hexagonal motif with clean, tech-oriented architectural lines, glowing with a cyberpunk aesthetic in electric pink, deep violet-purple, and neon cyan-blue. 1:1 aspect ratio, high-end vector style on a solid black background. Sophisticated, balanced, and modern.`,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: "1:1"
            }
          }
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            return { url: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}` };
          }
        }
        return { url: null, error: "No image data returned." };
      } catch (error: any) {
        console.error("Image Generation Error:", error);
        const isQuota = error?.message?.includes("429") || error?.message?.includes("RESOURCE_EXHAUSTED");
        return { 
          url: null, 
          error: error?.message || "Generation failed", 
          isQuotaExceeded: isQuota 
        };
      }
    });
  }

  async generateDog(name: string, role: string): Promise<ImageResult> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    return this.executeWithRetry(async () => {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [
              {
                text: `A cinematic, high-detail cyberpunk portrait of a dog named "${name}" acting as a "${role}". The dog is wearing a sleek futuristic harness with glowing neon fiber-optic lines in cyan and pink. For Rocky, emphasize a sturdy, brave security appearance. For Hershey, emphasize a friendly, warm, chocolate-toned or supportive appearance. The background is a dark, high-tech server room with soft blue bokeh lights. Cinematic lighting, hyper-realistic, 1:1 aspect ratio.`,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: "1:1"
            }
          }
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            return { url: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}` };
          }
        }
        return { url: null, error: "No image data returned." };
      } catch (error: any) {
        console.error("Dog Image Generation Error:", error);
        const isQuota = error?.message?.includes("429") || error?.message?.includes("RESOURCE_EXHAUSTED");
        return { 
          url: null, 
          error: error?.message || "Generation failed", 
          isQuotaExceeded: isQuota 
        };
      }
    });
  }
}

export const imageService = new ImageService();
