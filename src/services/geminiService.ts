import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getMovieRecommendations(userInterests: string[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert movie analyst for CineVerse. Based on these interests: ${userInterests.join(', ')}, recommend 3 cinematic universes or movies.
      Return the response in JSON format:
      [{ "name": "Title", "prediction": 98, "description": "Short reasoning" }]`,
      config: {
        responseMimeType: "application/json",
      },
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
}
