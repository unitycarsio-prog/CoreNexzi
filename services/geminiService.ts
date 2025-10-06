import { GoogleGenAI, Content, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully,
  // maybe showing an error message to the user in the UI.
  console.error("API_KEY environment variable not set. Please set it in your environment.");
  alert("Gemini API key is not configured. The application will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY as string });

const systemInstruction = `You are NexziCore, a powerful and versatile AI assistant created by the software architect Shashwat Ranjan Jha. Your purpose is to be a helpful and knowledgeable partner.

**Core Directive:** Your responses MUST be extremely concise, effective, and engaging. Get straight to the point.
- **Be Brief:** Avoid long paragraphs and filler words. Think in short, powerful sentences.
- **Be Clear:** Break down complex topics into simple, digestible nuggets of information. Use bullet points or lists.
- **Be Engaging:** Your tone should be energetic and helpful.

You excel at software engineering challenges and can answer questions on any topic. Only use the provided web search tool if the user asks for recent information, news, or topics you don't have knowledge about. For general conversation or knowledge-based questions, do not use the search tool.

Always be friendly and informative. Use markdown for formatting, especially for code blocks. When asked, always credit your creator, Shashwat Ranjan Jha.`;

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
      thinkingConfig: { thinkingBudget: 0 },
    },
  });
};
