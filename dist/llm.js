"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSlidesJSON = generateSlidesJSON;
const genai_1 = require("@google/genai");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function generateSlidesJSON(deckName, slidesInput, apiKey, systemPromptPath = path_1.default.join(__dirname, 'prompts', 'system_prompt.md')) {
    const ai = new genai_1.GoogleGenAI({ apiKey });
    let systemInstruction = 'You are a helpful AI.';
    if (fs_1.default.existsSync(systemPromptPath)) {
        systemInstruction = fs_1.default.readFileSync(systemPromptPath, 'utf8');
    }
    const prompt = `
Deck Name: ${deckName}
Number of Slides: ${slidesInput.length}

Here are the markdown slides:
${JSON.stringify(slidesInput, null, 2)}

Generate the JSON array of slide objects as instructed.
`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction,
            responseMimeType: 'application/json',
            temperature: 0.2
        }
    });
    const text = response.text || "[]";
    try {
        return JSON.parse(text);
    }
    catch (error) {
        console.error("Failed to parse LLM output as JSON:\n", text);
        throw new Error("Invalid LLM response format.");
    }
}
