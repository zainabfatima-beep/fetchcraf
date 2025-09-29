
import { GoogleGenAI, Type } from "@google/genai";
import type { QuizAnswers, ToyRecommendation } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const toyRecommendationSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      toyName: {
        type: Type.STRING,
        description: "The name of the toy from the provided list.",
      },
      description: {
        type: Type.STRING,
        description: "A fun, benefit-driven description (max 30 words) that connects the toy's features to the pet's profile.",
      },
      imagePrompt: {
        type: Type.STRING,
        description: "A detailed prompt for generating a product image. Describe the toy on a clean, modern, pastel-colored background in a studio shot style.",
      },
    },
    required: ["toyName", "description", "imagePrompt"],
  },
};

export const getToyRecommendations = async (answers: QuizAnswers): Promise<ToyRecommendation[]> => {
  const toyList = [
    "GlowNest Burrow Ball",
    "AromaPlay Cube",
    "HoverPaw Disc",
    "DreamWeave Hammock Pod",
    "EchoBark Mirror Sphere",
    "Mood-Responsive Play Pod",
    "Scent-Memory Puzzle",
    "Tug-of-War Companion Arm",
    "Chewable Story Cube",
  ].join(', ');

  const prompt = `
    You are a creative product specialist for 'FetchCraft', a playful and modern pet toy brand.
    Based on the following pet profile, recommend exactly two unique pet toys.

    **You MUST choose two toys from this specific list:** ${toyList}.

    Do not invent new toys. Select the two most suitable toys from the provided list based on the pet's profile.

    Pet Profile:
    - Pet Type: ${answers.petType}
    - Play Style: ${answers.playStyle}
    - Activity Level: ${answers.activityLevel}
    - Age: ${answers.petAge}
    - Prefers eco-friendly/sensory toys: ${answers.ecoFeatures}

    For each of the two selected toys:
    1.  Provide a fun, benefit-driven description (max 30 words) that connects the toy's features to the pet's profile.
    2.  Provide a detailed, vivid prompt for an AI image generator to create a product shot. The prompt should describe the toy on a clean, modern, pastel-colored background.

    Return the response in the specified JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: toyRecommendationSchema,
      },
    });

    const jsonText = response.text.trim();
    const recommendations: ToyRecommendation[] = JSON.parse(jsonText);
    
    // Now generate images for each recommendation
    const imagePromises = recommendations.map(async (rec) => {
      const imageResponse = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: rec.imagePrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        },
      });

      if (imageResponse.generatedImages && imageResponse.generatedImages.length > 0) {
        const base64ImageBytes = imageResponse.generatedImages[0].image.imageBytes;
        rec.imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
      }
      return rec;
    });

    return Promise.all(imagePromises);

  } catch (error) {
    console.error("Error fetching toy recommendations:", error);
    // Return a fallback recommendation on error
    return [
      {
        toyName: "Classic Fetch Ball",
        description: "A timeless classic for endless fun. Bouncy, durable, and ready for action!",
        imagePrompt: "A bright red rubber ball on a light blue background.",
        imageUrl: `https://picsum.photos/512/512?random=${Math.random()}`
      }
    ];
  }
};
