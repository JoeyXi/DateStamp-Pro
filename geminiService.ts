
import { GoogleGenAI, Type } from "@google/genai";
import { FontStyle, Shape } from "./types";

export const generateStyleFromAI = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on the theme "${prompt}", suggest a visual style for a date stamp icon.
    Return a JSON object with: 
    - bgColor (hex)
    - textColor (hex)
    - borderColor (hex)
    - font (one of: ${Object.values(FontStyle).join(', ')})
    - shape (one of: ${Object.values(Shape).join(', ')})`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          bgColor: { type: Type.STRING },
          textColor: { type: Type.STRING },
          borderColor: { type: Type.STRING },
          font: { type: Type.STRING },
          shape: { type: Type.STRING }
        },
        required: ["bgColor", "textColor", "borderColor", "font", "shape"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("AI Response parse error", e);
    return null;
  }
};
