import { GoogleGenerativeAI } from "@google/generative-ai";
import { PERSONAL_INFO, SKILLS } from "../constants";

// In Vite, we access the env variables via import.meta.env
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(API_KEY);

export const getGeminiResponse = async (userMessage: string) => {
  // Guard clause for missing API key
  if (!API_KEY) {
    return "The AI assistant is currently offline. Please contact me via the contact form!";
  }

  try {
    // 1. Initialize the model with the system instructions
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: {
        role: "system",
        parts: [{
          text: `You are a professional AI assistant for ${PERSONAL_INFO.name}'s portfolio website. 
          Background: ${PERSONAL_INFO.about}
          Role: ${PERSONAL_INFO.role}
          Skills: ${SKILLS.map(s => s.name).join(", ")}
          Contact: ${PERSONAL_INFO.email}
          Tone: Professional, helpful, concise, and friendly. 
          Answer questions about ${PERSONAL_INFO.name}'s skills, experience, and how to hire him. 
          If asked about things unrelated to ${PERSONAL_INFO.name}'s career, politely redirect them.`
        }]
      }
    });

    // 2. Start a chat session (better for back-and-forth conversations)
    const chat = model.startChat();
    const result = await chat.sendMessage(userMessage);
    const response = await result.response;

    return response.text();
    
  } catch (error) {
    console.error("Gemini Error:", error);
    // Be careful not to leak the actual error to the UI for security reasons
    return `I encountered an error while thinking. Let's try again or you can contact ${PERSONAL_INFO.name} directly!`;
  }
};