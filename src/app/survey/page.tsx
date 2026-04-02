"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import CategoryCard from "@/components/survey/CategoryCard";
import SubItemPicker from "@/components/survey/SubItemPicker";
import Button from "@/components/ui/Button";
import {
  OPIC_CATEGORIES,
  MIN_CATEGORIES,
  MAX_CATEGORIES,
  DIFFICULTY_STRUCTURE,
} from "@/lib/constants";
import type { SurveyCategory } from "@/types/survey";

export default function SurveyPage() {
  const router = useRouter();
  const [selectedCategories, setSelectedCategories] = useState<
    Map<string, string[]>
  >(new Map());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedCount = selectedCategories.size;
  const canProceed =
    selectedCount >= MIN_CATEGORIES && selectedCount <= MAX_CATEGORIES;

  function handleToggleCategory(name: string) {
    setSelectedCategories((prev) => {
      const next = new Map(prev);
      if (next.has(name)) {
        next.delete(name);
      } else if (next.size < MAX_CATEGORIES) {
        const cat = OPIC_CATEGORIES.find((c) => c.name === name);
        next.set(name, cat ? [...cat.subItems] : []);
      }
      return next;
    });
  }

  function handleToggleItem(categoryName: string, item: string) {
    setSelectedCategories((prev) => {
      const next = new Map(prev);
      const items = next.get(categoryName);
      if (!items) return next;

      if (items.includes(item)) {
        const filtered = items.filter((i) => i !== item);
        if (filtered.length === 0) {
          next.delete(categoryName);
        } else {
          next.set(categoryName, filtered);
        }
      } else {
        next.set(categoryName, [...items, item]);
      }
      return next;
    });
  }

  async function handleStart() {
    if (!canProceed) return;
    setIsSubmitting(true);

    const categories: SurveyCategory[] = Array.from(
      selectedCategories.entries()
    ).map(([name, items]) => ({ name, items }));

    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categories,
          difficulty: DIFFICULTY_STRUCTURE,
        }),
      });

      if (!res.ok) throw new Error("Survey save failed");

      const survey = await res.json();
      router.push(`/mock-test?survey_id=${survey.id}`);
    } catch (err) {
      console.error("Survey submission error:", err);
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text">배경설문 선택</h1>
          <p className="mt-2 text-text-light">
            실제 OPIc 시험처럼 관심 있는 주제를 {MIN_CATEGORIES}~
            {MAX_CATEGORIES}개 선택하세요. 선택한 주제에 맞는 질문이
            출제됩니다.
          </p>
        </div>

        {/* 카테고리 선택 */}
        <section className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">주제 카테고리</h2>
            <span
              className={`text-sm font-medium ${
                canProceed ? "text-success" : "text-text-light"
              }`}
            >
              {selectedCount}/{MAX_CATEGORIES} 선택
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {OPIC_CATEGORIES.map((cat) => (
              <CategoryCard
                key={cat.name}
                category={cat}
                selected={selectedCategories.has(cat.name)}
                onToggle={handleToggleCategory}
              />
            ))}
          </div>
        </section>

        {/* 세부 항목 선택 */}
        {selectedCount > 0 && (
          <section className="mb-8 space-y-3">
            <h2 className="text-lg font-semibold">세부 항목</h2>
            {OPIC_CATEGORIES.filter((cat) =>
              selectedCategories.has(cat.name)
            ).map((cat) => (
              <SubItemPicker
                key={cat.name}
                category={cat}
                selectedItems={selectedCategories.get(cat.name) || []}
                onToggleItem={handleToggleItem}
              />
            ))}
          </section>
        )}

        {/* 시작 버튼 */}
        <div className="flex items-center justify-between rounded-lg border border-border bg-white p-4">
          <div className="text-sm text-text-light">
            <span className="font-medium text-text">난이도:</span>{" "}
            {DIFFICULTY_STRUCTURE} (자동 조절)
          </div>
          <Button
            size="lg"
            disabled={!canProceed || isSubmitting}
            onClick={handleStart}
          >
            {isSubmitting ? "준비 중..." : "모의고사 시작"}
          </Button>
        </div>

        {!canProceed && selectedCount > 0 && selectedCount < MIN_CATEGORIES && (
          <p className="mt-2 text-center text-sm text-warning">
            최소 {MIN_CATEGORIES}개 카테고리를 선택해주세요 (현재{" "}
            {selectedCount}개)
          </p>
        )}
      </main>
    </>
  );
}
