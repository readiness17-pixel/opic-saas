// POST /api/mock-test — Claude Haiku로 질문 생성
import { NextResponse } from "next/server";
import { claudeChat } from "@/lib/openai";
import { buildQuestionGenerationPrompt } from "@/lib/prompts";
import { saveToTable, queryTable } from "@/lib/bkend";
import type { SurveyCategory } from "@/types/survey";

interface MockTestRequest {
  survey_id: string;
  mode: "exam" | "practice";
}

export async function POST(request: Request) {
  try {
    const body: MockTestRequest = await request.json();

    let categories: SurveyCategory[] = [];
    let difficulty = "5-4-5-6";

    const surveys = await queryTable<{
      categories: SurveyCategory[];
      difficulty: string;
    }>("surveys", { id: body.survey_id });

    if (surveys.length > 0) {
      categories = surveys[0].categories;
      difficulty = surveys[0].difficulty;
    }

    // Claude Haiku로 질문 생성
    const prompt = buildQuestionGenerationPrompt(categories, difficulty);
    const content = await claudeChat(prompt, { temperature: 0.8 });

    let parsed;
    try {
      // JSON 블록 추출 (```json ... ``` 또는 순수 JSON)
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
    } catch {
      parsed = [];
    }
    const questions = Array.isArray(parsed) ? parsed : parsed.questions || [];

    const mockTest = await saveToTable("mock_tests", {
      survey_id: body.survey_id,
      questions,
      question_count: questions.length,
      mode: body.mode || "exam",
      status: "in_progress",
      started_at: new Date().toISOString(),
    });

    return NextResponse.json(mockTest, { status: 201 });
  } catch (err) {
    console.error("Mock test generation error:", err);
    return NextResponse.json(
      { error: "모의고사 생성에 실패했습니다" },
      { status: 500 }
    );
  }
}
