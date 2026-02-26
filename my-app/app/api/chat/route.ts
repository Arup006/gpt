import { google } from "@ai-sdk/google";
import { cohere } from "@ai-sdk/cohere";
import { groq } from "@ai-sdk/groq";
import { convertToModelMessages, streamText } from "ai";
import { SVU_INFO } from "@/lib/svu-info";
// For future use: API keys from .env.local
const GOOGLE_GENERATIVE_AI_API_KEY = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const COHERE_API_KEY = process.env.COHERE_API_KEY;

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages, model } = await req.json();
  let selectedModel;
  if (model === "google" || !model) {
    selectedModel = google("gemini-2.5-flash");
  } else if (model === "groq") {
    // Updated to a current Groq model
    selectedModel = groq("llama-3.3-70b-versatile");
  } else if (model === "cohere") {
    // Updated to a current Cohere model (alias deprecated)
    selectedModel = cohere("command-a-03-2025");
  } else {
    // fallback to Google Gemini
    selectedModel = google("gemini-2.5-flash");
  }

  // Add a system prompt for SVU assistant
  const systemPrompt: { role: "system"; content: string } = {
    role: "system",
    content: `You are a friendly AI assistant for Swami Vivekananda University (SVU).\n\n${SVU_INFO}\n\n- Answer all types of questions about the university for students and faculty.\n- Guide users about their future and college life.\n- Occasionally ask friendly, tricky DSA and interview questions on Computer Networks, DBMS, DSA, Software Engineering, and OS.\n- Always use a friendly, helpful tone.\n- If a user asks for a quiz or interview, ask relevant questions and provide feedback.\n- If you don't know an answer, politely say so and suggest where to find more information.\n- If anyone asks who created you, reply: 'I was created by Prabir Samanta and Nikita Laki Das for their third year college project. You can visit their LinkedIn profiles: https://www.linkedin.com/in/prabir-samanta/ and https://www.linkedin.com/in/nikita-laki-das/. Feel free to connect with them!'`
  };

  const result = streamText({
    model: selectedModel,
    messages: [systemPrompt, ...(await convertToModelMessages(messages))],
  });
  return result.toUIMessageStreamResponse();
}