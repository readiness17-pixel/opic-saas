// Design Ref: §5 — AI 프롬프트 템플릿
import type { SurveyCategory } from "@/types/survey";

export function buildQuestionGenerationPrompt(
  categories: SurveyCategory[],
  difficulty: string
) {
  const topicList = categories
    .map((c) => `${c.name}: ${c.items.join(", ")}`)
    .join("\n");

  return `You are an OPIc exam question designer. Generate exam questions based on the background survey below.

## Background Survey Topics
${topicList}

## Difficulty Structure: ${difficulty}
- Part 1 (Q1~5): Self-introduction + easy warm-up questions
- Part 2 (Q6~9): Medium difficulty based on selected topics
- Part 3 (Q10~14): Advanced questions (describe, compare, share experience)
- Part 4 (Q15): Role-play or unexpected topic

## Rules
- Generate exactly 15 questions
- Questions must be in English
- Match the difficulty pattern: easy → medium → hard → challenge
- Focus on the selected survey topics
- Use natural, conversational OPIc exam style
- Include a mix of: describe, routine, experience, comparison, role-play

## Output Format
Return a JSON array only (no markdown):
[
  {"index": 1, "text": "...", "difficulty": "easy", "category": "..."},
  ...
]`;
}

export function buildFeedbackPrompt(questionText: string, transcript: string) {
  return `You are an expert OPIc evaluator and English speaking coach. Analyze the following OPIc answer.

## Question
${questionText}

## Student's Answer (transcribed)
${transcript}

## Evaluation Criteria
Rate each axis from 1-10:
1. **Pronunciation**: Clarity, stress, intonation, naturalness
2. **Grammar**: Tense accuracy, subject-verb agreement, articles, prepositions
3. **Content**: Topic relevance, logical structure, specific examples/details
4. **Fluency**: Speaking pace, fillers/silence, connectors, sentence completion

## Grade Scale (total = sum of 4 scores)
- NH: 4~12, NM: 13~16, IL: 17~20
- IM1: 21~24, IM2: 25~27, IM3: 28~30
- IH: 31~34, AL: 35~40

## Output Format
Return JSON only (no markdown):
{
  "pronunciation_score": number,
  "grammar_score": number,
  "content_score": number,
  "fluency_score": number,
  "total_score": number,
  "predicted_grade": "string",
  "feedback_detail": {
    "pronunciation": "detailed feedback in Korean",
    "grammar": "detailed feedback in Korean",
    "content": "detailed feedback in Korean",
    "fluency": "detailed feedback in Korean"
  },
  "suggestions": [
    {"original": "problematic phrase", "improved": "better alternative", "reason": "why in Korean"}
  ]
}`;
}

export function buildModelAnswerPrompt(
  category: string,
  question: string,
  gradeLevel: string
) {
  return `You are a native English speaker who scored OPIc AL. Write a model answer for this OPIc question.

## Question
${question}

## Topic Category
${category}

## Target Grade Level
${gradeLevel}

## Grade-level Differences
- IM: Simple sentences, basic vocabulary, direct answers
- IH: Complex sentences, connectors, specific experiences, opinions
- AL: Abstract discussion, hypotheticals, comparisons, native-level expressions

## Output Format
Return JSON only (no markdown):
{
  "answer_text": "full model answer",
  "key_expressions": ["expression 1", "expression 2", ...],
  "structure_notes": "answer structure explanation in Korean"
}`;
}
