"use client";

import Card from "@/components/ui/Card";
import type { CategoryConfig } from "@/types/survey";

interface CategoryCardProps {
  category: CategoryConfig;
  selected: boolean;
  onToggle: (name: string) => void;
}

export default function CategoryCard({
  category,
  selected,
  onToggle,
}: CategoryCardProps) {
  return (
    <Card
      selected={selected}
      className="cursor-pointer select-none"
      onClick={() => onToggle(category.name)}
      role="checkbox"
      aria-checked={selected}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle(category.name);
        }
      }}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{category.icon}</span>
        <div>
          <h3 className="font-semibold text-text">{category.name}</h3>
          <p className="text-xs text-text-light">{category.description}</p>
        </div>
      </div>
    </Card>
  );
}
