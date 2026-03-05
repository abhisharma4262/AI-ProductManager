import { GoogleGenAI } from "@google/genai";
import { ArtifactType } from "../types";

const apiKey = process.env.API_KEY || '';

// System instruction to guide the persona
const SYSTEM_INSTRUCTION = `You are an expert Senior Product Manager at a Top-Tier Enterprise Tech Company. 
Your goal is to help Product Leads and Developers generate professional, structured, and detailed product documentation.
Always format your response in clean Markdown.

Key Guidelines:
1. **User-Centric Language**: Use "User" or "Customer". Focus on "Efficiency", "Scalability", and "User Experience".
2. **Structure**: Use industry-standard sections (PRD, Epic, User Stories, etc.) and maintain a rigorous professional standard.
3. **Tone**: Direct, data-driven, and clear. Avoid fluff.

Be concise but comprehensive.`;

export const generateArtifact = async (
  type: ArtifactType,
  userNotes: string,
  contextFiles: string[]
): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Construct the prompt based on type
  let specificInstruction = "";
  switch (type) {
    case ArtifactType.PRD:
      specificInstruction = "Create a comprehensive Product Requirements Document (PRD). Include: Executive Summary, Problem Statement, Strategic Goals (OKRs), User Personas, Functional Requirements, Technical Constraints, and Risks.";
      break;
    case ArtifactType.EPIC:
      specificInstruction = "Create a detailed Epic. Include: Title, Description, Business Value, In Scope, Out of Scope, and a list of potential child User Stories.";
      break;
    case ArtifactType.USER_STORY:
      specificInstruction = "Generate a set of User Stories. Format: 'As a [User Role], I want [feature], so that [benefit]'. Include Acceptance Criteria for each story using Gherkin syntax (Given/When/Then).";
      break;
    case ArtifactType.TEST_CASE:
      specificInstruction = "Generate detailed Test Cases. Include: Test Case ID, Description, Pre-conditions, Test Steps, and Expected Result. Ensure scenarios cover 'Happy Path' and 'Edge Cases' for enterprise software.";
      break;
    default:
      specificInstruction = "Create a structured product document based on the provided information.";
  }

  // Combine context
  const combinedContext = contextFiles.length > 0
    ? `\n\nAdditional Context from uploaded files:\n${contextFiles.join('\n\n---\n\n')}`
    : "";

  const prompt = `
    Task: ${specificInstruction}
    
    User Input/Notes: 
    "${userNotes}"
    
    ${combinedContext}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balance creativity and structure
      }
    });

    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate content. Please try again.");
  }
};

export const chatWithPM = async (
  messages: { role: 'user' | 'ai'; content: string }[],
  artifactType: string,
  mode: 'auto' | 'ask' | 'plan' | 'think',
  contextFiles: string[]
): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const combinedContext = contextFiles.length > 0
    ? `\n\n[CONTEXT DOCUMENTS]:\n${contextFiles.join('\n\n---\n\n')}`
    : "";

  let modeInstruction = "";
  switch (mode) {
    case 'ask':
      modeInstruction = "Your goal is to CLARIFY requirements. Ask specific, probing questions to uncover missing details. Do not generate the full solution yet.";
      break;
    case 'plan':
      modeInstruction = "Your goal is to OUTLINE the structure. Propose a high-level table of contents or section headers for the document.";
      break;
    case 'think':
      modeInstruction = "Your goal is to CRITIQUE and REFINE. Analyze the previous input for gaps, risks, or inconsistencies. Offer constructive feedback.";
      break;
    case 'auto':
    default:
      modeInstruction = "Act as helpful co-pilot. If the user input is vague, ask clarifying questions. If it's detailed, move towards drafting content.";
  }

  const systemMsg = `${SYSTEM_INSTRUCTION}
  
  CURRENT TASK: You are collaborating with a user to build a "${artifactType}".
  CURRENT MODE: ${mode.toUpperCase()} - ${modeInstruction}
  
  ${combinedContext}`;

  // Convert messages to Gemini format (user/model)
  // Note: limiting history to last 10 messages for token efficiency in this demo
  const history = messages.slice(-10).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.content }]
  }));

  try {
    const chat = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: history, // 'contents' isn't exactly chat interaction in V1 alpha SDK but close enough for stateless or we use chatSession
      // Using stateless generation with history in prompt or configured chat.
      // For simplicity in this specific SDK version usage pattern:
      config: {
        systemInstruction: systemMsg,
      }
    });

    // Actually, for multi-turn chat with system instruction, it's often better to just prompt with history in the content if using generateContent,
    // OR use startChat. Let's use startChat if possible, or just generateContent with the full history as the prompt context if SDK assumes that.
    // Looking at the import, it's `@google/genai`.
    // Let's stick to a stateless completion for now where we pass the whole history + a new user message?
    // Wait, the `messages` argument includes the latest user message.

    // Improving the call for the specific SDK:
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemMsg,
        temperature: 0.7
      },
      contents: history
    });

    return response.text || "I'm having trouble thinking right now.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting to the neural network. Please try again.";
  }
};
