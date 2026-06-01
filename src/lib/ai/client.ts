import OpenAI from "openai";

export function hasOpenAI() {
  return !!process.env.OPENAI_API_KEY?.trim();
}

export function getOpenAIClient() {
  if (!hasOpenAI()) return null;
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}
