// Groq 올인원 (완전 무료) — Whisper STT + Llama 3.1 70B 피드백/질문 생성
import Groq from "groq-sdk";

let _groq: Groq | null = null;

function getGroq(): Groq {
  if (!_groq) {
    _groq = new Groq({
      apiKey: process.env.GROQ_API_KEY || "placeholder",
    });
  }
  return _groq;
}

// --- LLM Chat (질문 생성, 피드백 분석) ---
export async function claudeChat(
  prompt: string,
  options?: { temperature?: number; maxTokens?: number }
): Promise<string> {
  const completion = await getGroq().chat.completions.create({
    model: "llama-3.1-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: options?.temperature ?? 0.5,
    max_tokens: options?.maxTokens || 4096,
  });

  return completion.choices[0]?.message?.content || "";
}

// --- STT (음성→텍스트) ---
export async function transcribeAudio(file: File): Promise<string> {
  const transcription = await getGroq().audio.transcriptions.create({
    model: "whisper-large-v3",
    file,
    language: "en",
  });
  return transcription.text;
}
