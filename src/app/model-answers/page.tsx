"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { OPIC_CATEGORIES } from "@/lib/constants";

const GRADE_LEVELS = ["IM", "IH", "AL"] as const;

// 데모 모범답안 데이터
const DEMO_ANSWERS: Record<string, Record<string, { question: string; answer: string; expressions: string[] }[]>> = {
  "여행": {
    IM: [
      {
        question: "Do you like to travel?",
        answer: "Yes, I like to travel. I usually go on trips once or twice a year. Last year, I went to Jeju Island with my friends. We went to the beach and ate delicious food. It was very fun.",
        expressions: ["once or twice a year", "went to the beach", "it was very fun"],
      },
    ],
    IH: [
      {
        question: "Tell me about a memorable trip you've taken.",
        answer: "A couple of years ago, I took a trip to Busan with my college friends. We'd been planning it for months, and when we finally got there, the weather was perfect. We spent most of our time at Haeundae Beach, trying street food at Gukje Market, and exploring Gamcheon Culture Village. What made it truly special was this tiny seafood restaurant we stumbled upon — the owner recommended the freshest sashimi I've ever had. It was one of those trips where everything just clicked.",
        expressions: ["stumbled upon", "everything just clicked", "what made it truly special was"],
      },
    ],
    AL: [
      {
        question: "How has traveling changed you as a person?",
        answer: "I'd say traveling has fundamentally shaped how I see the world. Before I started traveling regularly, I had this very narrow perspective — I assumed everyone lived and thought the way people around me did. But once I started exploring different places, even just within Korea, I realized how diverse people's lifestyles and values can be. For instance, when I visited a small village in Gangwon-do, the pace of life was completely different from Seoul. It really put things into perspective and made me question whether the hustle culture I was so used to was actually what I wanted. I think that's the real gift of travel — it forces you to step outside your bubble and reconsider your assumptions.",
        expressions: ["fundamentally shaped", "put things into perspective", "step outside your bubble", "reconsider your assumptions"],
      },
    ],
  },
  "영화/드라마": {
    IM: [
      {
        question: "What kind of movies do you like?",
        answer: "I like action movies. They are exciting and fun to watch. My favorite movie is Avengers. I watched it at the theater with my friends. The special effects were amazing.",
        expressions: ["exciting and fun", "special effects were amazing"],
      },
    ],
    IH: [
      {
        question: "Tell me about a movie that left a strong impression on you.",
        answer: "One movie that really stuck with me is Parasite by Bong Joon-ho. I watched it when it first came out, and I was completely blown away by how it seamlessly blended dark humor with social commentary. The scene where the Kim family infiltrates the Park household is both hilarious and deeply unsettling. What I found most impressive was how the film managed to be entertaining while making a powerful statement about class inequality. It's the kind of movie that stays with you long after the credits roll.",
        expressions: ["stuck with me", "blown away by", "seamlessly blended", "stays with you long after"],
      },
    ],
    AL: [
      {
        question: "How do you think streaming services have impacted the film industry?",
        answer: "That's a fascinating question, and I think the impact has been both transformative and somewhat controversial. On one hand, streaming platforms like Netflix have democratized access to cinema — people in remote areas who might not have a theater nearby can now watch world-class films on their phones. They've also given opportunities to independent filmmakers who might never have gotten traditional distribution. On the other hand, there's a legitimate concern that the theatrical experience is being eroded. There's something irreplaceable about watching a film on a massive screen with surround sound and a live audience. I think the industry will eventually find a hybrid model, but the transition period is definitely creating some tension between purists and pragmatists.",
        expressions: ["democratized access to", "there's a legitimate concern that", "something irreplaceable about", "find a hybrid model"],
      },
    ],
  },
};

export default function ModelAnswersPage() {
  const [selectedCategory, setSelectedCategory] = useState("여행");
  const [selectedGrade, setSelectedGrade] = useState<string>("IH");

  const categoryAnswers = DEMO_ANSWERS[selectedCategory];
  const answers = categoryAnswers?.[selectedGrade] || [];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">모범답안 라이브러리</h1>
        <p className="text-sm text-text-light mb-6">
          주제별 · 등급별 모범답안과 핵심 표현을 학습하세요
        </p>

        {/* Category Selection */}
        <div className="flex gap-2 flex-wrap mb-4">
          {OPIC_CATEGORIES.filter((c) =>
            Object.keys(DEMO_ANSWERS).includes(c.name)
          ).map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                selectedCategory === cat.name
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-text-light border-border hover:border-primary"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Grade Filter */}
        <div className="flex gap-2 mb-6">
          {GRADE_LEVELS.map((grade) => (
            <button
              key={grade}
              onClick={() => setSelectedGrade(grade)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                selectedGrade === grade
                  ? "bg-emerald-500 text-white border-emerald-500"
                  : "bg-white text-text-light border-border hover:border-emerald-400"
              }`}
            >
              {grade}
            </button>
          ))}
        </div>

        {/* Answers */}
        {answers.length === 0 ? (
          <div className="text-center py-12 text-text-light">
            <p className="text-lg mb-2">아직 모범답안이 없습니다</p>
            <p className="text-sm">
              다른 주제나 등급을 선택해보세요. API 연동 후 GPT-4o가 자동
              생성합니다.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {answers.map((a, i) => (
              <div
                key={i}
                className="rounded-lg border border-border bg-white overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-border">
                  <span className="text-sm font-medium text-text">
                    {a.question}
                  </span>
                </div>
                <div className="px-4 py-4">
                  <p className="text-sm text-text leading-relaxed whitespace-pre-line">
                    {a.answer}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {a.expressions.map((exp) => (
                      <span
                        key={exp}
                        className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
