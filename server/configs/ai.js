import OpenAI from "openai";

const retiredModel = "gemini-2.5-flash";
const defaultModel = "gemini-3.5-flash-lite";

export const AI_MODEL =
    process.env.OPENAI_MODEL === retiredModel
        ? defaultModel
        : process.env.OPENAI_MODEL || defaultModel;

const ai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_BASE_URL,
});

export default ai;