// POST /api/answer/[id]/feedback — Claude Haiku 4축 피드백
import { NextResponse } from "next/server";
import { claudeChat } from "@/lib/openai";
import { buildFeedbackPrompt } from "@/lib/prompts";
import { saveToTable } from "@/lib/bkend";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: answerId } = await params;
    const body = await request.json();
    const { question_text, transcript } = body;

    if (!transcript) {
      return NextResponse.json(
        { error: "transcript가 필요합니다" },
        { status: 400 }
      );
    }

    // Claude Haiku로 4축 피드백 분석
    const prompt = buildFeedbackPrompt(question_text, transcript);
    const content = await claudeChat(prompt, { temperature: 0.3 });

    let feedbackData;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      feedbackData = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
    } catch {
      feedbackData = {};
    }

    const feedback = await saveToTable("feedbacks", {
      answer_id: answerId,
      ...feedbackData,
    });

    return NextResponse.json(feedback, { status: 201 });
  } catch (err) {
    console.error("Feedback generation error:", err);
    return NextResponse.json(
      { error: "피드백 생성에 실패했습니다" },
      { status: 500 }
    );
  }
}
