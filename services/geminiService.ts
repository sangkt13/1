import { GoogleGenAI } from "@google/genai";
import { GenerationResult } from "../types";

const processEnvApiKey = process.env.API_KEY;

if (!processEnvApiKey) {
  console.error("API_KEY is missing in process.env");
}

const ai = new GoogleGenAI({ apiKey: processEnvApiKey || '' });

/**
 * Sends an image and a text prompt to Gemini 2.5 Flash Image for editing.
 * @param imageBase64 Full data URI (e.g., "data:image/png;base64,...")
 * @param prompt User instruction
 */
export const editImageWithGemini = async (
  imageBase64: string,
  prompt: string
): Promise<GenerationResult> => {
  try {
    // 1. Parse the Base64 string to separate metadata from raw data
    // Format: "data:image/png;base64,iVBORw0KGgo..."
    const matches = imageBase64.match(/^data:(.+);base64,(.+)$/);
    
    if (!matches || matches.length !== 3) {
      throw new Error("Invalid image format. Please ensure it is a valid image file.");
    }

    const mimeType = matches[1];
    const rawBase64 = matches[2];

    // 2. Call the Gemini API
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: rawBase64,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    let generatedImageUri: string | null = null;
    let generatedText: string | null = null;

    // 3. Extract output
    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content.parts;
      
      for (const part of parts) {
        // Check for inline image data
        if (part.inlineData && part.inlineData.data) {
          const mime = part.inlineData.mimeType || 'image/png';
          generatedImageUri = `data:${mime};base64,${part.inlineData.data}`;
        } 
        // Check for text output (sometimes the model explains what it did)
        else if (part.text) {
          generatedText = part.text;
        }
      }
    }

    if (!generatedImageUri && !generatedText) {
      throw new Error("The model did not return an image or text. Try a different prompt.");
    }

    return {
      imageUri: generatedImageUri,
      text: generatedText
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};