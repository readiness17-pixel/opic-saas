// Groq Whisper (무료 STT) + Claude Haiku (피드백/질문 생성)
import Anthropic from "@anthropic-ai/sdk";
import Groq from "groq-sdk";

// --- Claude Haiku (피드백 분석, 질문 생성) ---
let _anthropic: Anthropic | null = null;

export function getClaude(): Anthropic {
  if (!_anthropic) {
    _anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY || "placeholder",
    });
  }
  return _anthropic;
}

export async function claudeChat(prompt: string, options?: {
  temperature?: number;
  maxTokens?: number;
}): Promise<string> {
  const message = await getClaude().messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: options?.maxTokens || 4096,
    messages: [{ role: "user", content: prompt }],
    temperature: options?.temperature ?? 0.5,
  });

  const block = message.content[0];
  return block.type === "text" ? block.text : "";
}

// --- Groq Whisper (무료 STT) ---
let _groq: Groq | null = null;

function getGroq(): Groq {
  if (!_groq) {
    _groq = new Groq({
      apiKey: process.env.GROQ_API_KEY || "placeholder",
    });
  }
  return _groq;
}

export async function transcribeAudio(file: File): Promise<string> {
  const transcription = await getGroq().audio.transcriptions.create({
    model: "whisper-large-v3",
    file,
    language: "en",
  });
  return transcription.text;
}
