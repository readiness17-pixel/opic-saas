// Design Ref: §9.1 — OpenAI 클라이언트 (지연 초기화)
import OpenAI from "openai";

let _client: OpenAI | null = null;

export function getOpenAI(): OpenAI {
  if (!_client) {
    _client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || "sk-placeholder",
    });
  }
  return _client;
}