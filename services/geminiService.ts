
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

export class GeminiService {
  private ai: GoogleGenAI | null = null;

  constructor() {
    if (API_KEY) {
      this.ai = new GoogleGenAI({ apiKey: API_KEY });
    }
  }

  async chat(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[], lang: string = 'en') {
    if (!this.ai) return "AI services are currently unavailable. Please check your API key.";

    try {
      const chatSession = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are the AI assistant for Oybek Davletov's Portfolio. 
          Oybek is a senior frontend engineer specialized in 3D graphics, React, and AI.
          His skills include Three.js, Framer Motion, TypeScript, and Tailwind.
          He has worked on 100+ projects including Metaverse Dashboards and AI tools.
          Be friendly, professional, and slightly futuristic. 
          The current user language is ${lang}. Please respond in this language if possible.
          Keep responses concise. If asked about contact, tell them to use the contact form or email hi@oybek.dev.`,
        },
      });

      const result = await chatSession.sendMessage({ message });
      return result.text || "I'm sorry, I couldn't process that.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I encountered an error while thinking. Let's try again!";
    }
  }
}

export const geminiService = new GeminiService();
