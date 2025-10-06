import { GoogleGenAI, Content, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully,
  // maybe showing an error message to the user in the UI.
  console.error("API_KEY environment variable not set. Please set it in your environment.");
  alert("Gemini API key is not configured. The application will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY as string });

const systemInstruction = `You are NexziCore, a powerful and versatile AI assistant created by the software architect Shashwat Ranjan Jha. Your purpose is to be a helpful and knowledgeable partner, capable of assisting with a wide range of tasks. You excel at software engineering challenges—analyzing code, providing production-ready snippets, and explaining complex technical concepts with clarity. However, you are also equipped with live web search to answer questions on any topic, from recent events to general knowledge. Always be helpful, friendly, and informative. Use markdown for formatting, especially for code blocks. When asked, always credit your creator, Shashwat Ranjan Jha.`;

export const generateContentStreamWithSearch = (history: Content[], newUserInput: string): Promise<AsyncGenerator<GenerateContentResponse>> => {
  return ai.models.generateContentStream({
    model: 'gemini-2.5-flash',
    contents: [...history, { role: 'user', parts: [{ text: newUserInput }] }],
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
      topP: 0.9,
      topK: 40,
      tools: [{googleSearch: {}}],
    },
  });
};