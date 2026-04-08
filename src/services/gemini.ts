import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AdCopy {
  headline: string;
  subheadline: string;
  cta: string;
  imagePrompt: string;
}

export async function generateAdCopy(productDescription: string, productUrl: string, style: string = "Professional"): Promise<AdCopy> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate ad copy for a product with this description: "${productDescription}" and URL: "${productUrl}".
    The desired style/vibe is: ${style}.
    Provide a catchy headline, a short subheadline, a strong call to action (CTA), and a detailed image generation prompt for a professional banner ad that matches this style.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING },
          subheadline: { type: Type.STRING },
          cta: { type: Type.STRING },
          imagePrompt: { type: Type.STRING, description: "A detailed prompt for generating a high-quality product image for a banner ad." },
        },
        required: ["headline", "subheadline", "cta", "imagePrompt"],
      },
    },
  });

  return JSON.parse(response.text);
}

export async function generateAdImage(prompt: string, aspectRatio: string, imageSize: "1K" | "2K" | "4K"): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents: {
      parts: [
        {
          text: prompt,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio as any,
        imageSize: imageSize,
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated");
}
