// Design Ref: §4.1 — POST /api/answer/[id]/feedback (AI 4축 피드백)
import { NextResponse } from "next/server";
import { getOpenAI } from "@/lib/openai";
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

    const prompt = buildFeedbackPrompt(question_text, transcript);
    const completion = await getOpenAI().chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0].message.content || "{}";
    const feedbackData = JSON.parse(content);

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
