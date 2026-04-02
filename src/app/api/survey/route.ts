// Design Ref: §4.1 — POST /api/survey
import { NextResponse } from "next/server";
import { saveToTable } from "@/lib/bkend";
import type { SurveyCategory } from "@/types/survey";

interface SurveyRequest {
  categories: SurveyCategory[];
  difficulty: string;
}

export async function POST(request: Request) {
  try {
    const body: SurveyRequest = await request.json();

    if (!body.categories || body.categories.length < 3) {
      return NextResponse.json(
        { error: "최소 3개 카테고리를 선택해주세요" },
        { status: 400 }
      );
    }

    if (body.categories.length > 6) {
      return NextResponse.json(
        { error: "최대 6개 카테고리까지 선택 가능합니다" },
        { status: 400 }
      );
    }

    const survey = await saveToTable("surveys", {
      categories: body.categories,
      difficulty: body.difficulty || "5-4-5-6",
    });

    return NextResponse.json(survey, { status: 201 });
  } catch (err) {
    console.error("Survey save error:", err);
    return NextResponse.json(
      { error: "배경설문 저장에 실패했습니다" },
      { status: 500 }
    );
  }
}
