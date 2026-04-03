// POST /api/answer/upload — Groq Whisper (무료 STT)
import { NextResponse } from "next/server";
import { transcribeAudio } from "@/lib/openai";
import { saveToTable } from "@/lib/bkend";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const audio = formData.get("audio") as File;
    const mockTestId = formData.get("mock_test_id") as string;
    const questionIndex = Number(formData.get("question_index"));
    const durationSeconds = Number(formData.get("duration_seconds") || 0);

    if (!audio || !mockTestId) {
      return NextResponse.json(
        { error: "audio와 mock_test_id가 필요합니다" },
        { status: 400 }
      );
    }

    // Groq Whisper로 STT (무료)
    const transcript = await transcribeAudio(audio);

    const audioUrl = `local://mock-test/${mockTestId}/q${questionIndex}.webm`;

    const answer = await saveToTable("answers", {
      mock_test_id: mockTestId,
      question_index: questionIndex,
      audio_url: audioUrl,
      transcript,
      duration_seconds: durationSeconds,
    });

    return NextResponse.json(answer, { status: 201 });
  } catch (err) {
    console.error("Answer upload error:", err);
    return NextResponse.json(
      { error: "답변 업로드에 실패했습니다" },
      { status: 500 }
    );
  }
}
