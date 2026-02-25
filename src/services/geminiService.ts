import { GoogleGenAI, Type } from "@google/genai";
import { TripPreferences, TripResponse } from "../types";

export interface CopilotResponse {
  itinerary: {
    day: number;
    title: string;
    activities: string[];
  }[];
  budget: {
    category: string;
    amount: number;
    note: string;
  }[];
  weather: {
    forecast: string;
    temp: string;
    precip: string;
    advice: string;
  };
  route: {
    description: string;
    safetyIndex: number;
    riskFactors: string[];
  };
  timeline: {
    time: string;
    event: string;
  }[];
  suggestions: string[];
}

const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return new GoogleGenAI({ apiKey });
};

export async function generateTripItinerary(prefs: TripPreferences): Promise<TripResponse> {
  const ai = getAI();
  const model = "gemini-2.5-flash"; // Supports Google Maps grounding

  const prompt = `You are an expert travel guide for Karnataka, India. 
  Plan a ${prefs.duration}-day trip within Karnataka for a ${prefs.travelers} group with a ${prefs.budget} budget. 
  The user is interested in: ${prefs.destination} (if specified) and ${prefs.interests.join(", ")}.
  
  If the destination is just "Karnataka", suggest a cohesive route (e.g., Heritage Circuit, Coastal Circuit, or Hill Station Circuit).
  
  Please provide a detailed day-by-day itinerary. For each place mentioned in Karnataka, provide specific recommendations for:
  - Sightseeing and landmarks (e.g., Hampi, Mysore Palace, Coorg, Gokarna)
  - Local Karnataka cuisine (e.g., Mysore Pak, Bisi Bele Bath, Neer Dosa)
  - Best times to visit and local cultural tips.
  
  Format the response clearly using Markdown with headers for each day.`;

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      tools: [{ googleMaps: {} }],
    },
  });

  return {
    text: response.text || "No itinerary generated.",
    groundingChunks: (response.candidates?.[0]?.groundingMetadata?.groundingChunks as any[]) || [],
  };
}

export async function getDestinationImage(destination: string): Promise<string | null> {
  const ai = getAI();
  // Using flash-image for destination visual
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: [{ text: `A beautiful, high-quality travel photography shot of ${destination}, capturing its essence and landmarks.` }],
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      }
    }
  });

  const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
  if (imagePart?.inlineData) {
    return `data:image/png;base64,${imagePart.inlineData.data}`;
  }
  return null;
}

export async function generateCopilotResponse(query: string): Promise<CopilotResponse> {
  const ai = getAI();
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are an AI Travel Copilot for Karnataka. Based on the user query: "${query}", generate a comprehensive travel plan. 
    Focus on Karnataka specific details, local risks, and rainy season advice if applicable.
    Return the response in JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.INTEGER },
                title: { type: Type.STRING },
                activities: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["day", "title", "activities"]
            }
          },
          budget: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                amount: { type: Type.NUMBER },
                note: { type: Type.STRING }
              },
              required: ["category", "amount", "note"]
            }
          },
          weather: {
            type: Type.OBJECT,
            properties: {
              forecast: { type: Type.STRING },
              temp: { type: Type.STRING },
              precip: { type: Type.STRING },
              advice: { type: Type.STRING }
            },
            required: ["forecast", "temp", "precip", "advice"]
          },
          route: {
            type: Type.OBJECT,
            properties: {
              description: { type: Type.STRING },
              safetyIndex: { type: Type.NUMBER },
              riskFactors: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["description", "safetyIndex", "riskFactors"]
          },
          timeline: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                event: { type: Type.STRING }
              },
              required: ["time", "event"]
            }
          },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["itinerary", "budget", "weather", "route", "timeline", "suggestions"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
