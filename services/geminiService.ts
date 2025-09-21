import { GoogleGenAI, Type } from '@google/genai';

// Vite env vars must start with VITE_
const AI_API_KEY = import.meta.env.VITE_API_KEY;

if (!AI_API_KEY) {
  throw new Error("VITE_API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: AI_API_KEY });

// Schema to validate Gemini response
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    moodName: {
      type: Type.STRING,
      description: 'A creative and fun name for the movie mood.'
    },
    movies: {
      type: Type.ARRAY,
      description: 'A list of 3 to 5 movies that fit the mood.',
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'The title of the movie.' },
          year: { type: Type.INTEGER, description: 'The release year of the movie.' }
        },
        required: ["title", "year"]
      }
    }
  },
  required: ["moodName", "movies"]
};

export const generateRandomMoodboard = async (): Promise<{
  moodName: string;
  movies: { title: string; year: number }[];
}> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a creative and fun movie moodboard. Provide a unique name for the mood and a list of 3 to 5 movies that fit this mood. Include title and release year for each movie.",
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      }
    });

    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);

    if (parsed.movies && parsed.movies.length > 0) {
      return parsed;
    } else {
      throw new Error("Gemini response did not contain valid movies.");
    }
  } catch (error) {
    console.error("Error generating moodboard from Gemini:", error);
    // Fallback in case API fails
    return {
      moodName: "AI's Pick: Unexpected Adventures",
      movies: [
        { title: "The Grand Budapest Hotel", year: 2014 },
        { title: "Spirited Away", year: 2001 },
        { title: "Back to the Future", year: 1985 },
      ]
    };
  }
};
