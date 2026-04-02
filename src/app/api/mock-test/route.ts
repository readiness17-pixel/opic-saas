// Design Ref: §4.1 — POST /api/mock-test (질문 생성)
import { NextResponse } from "next/server";
import { getOpenAI } from "@/lib/openai";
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

    // survey 데이터 조회 (bkend 미연동 시 survey_id에서 categories를 직접 전달받는 대안)
    let categories: SurveyCategory[] = [];
    let difficulty = "5-4-5-6";

    // survey_id로 조회 시도
    const surveys = await queryTable<{
      categories: SurveyCategory[];
      difficulty: string;
    }>("surveys", { id: body.survey_id });

    if (surveys.length > 0) {
      categories = surveys[0].categories;
      difficulty = surveys[0].difficulty;
    }

    // GPT-4o로 질문 생성
    const prompt = buildQuestionGenerationPrompt(categories, difficulty);
    const completion = await getOpenAI().chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0].message.content || "{}";
    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch {
      parsed = { questions: [] };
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
