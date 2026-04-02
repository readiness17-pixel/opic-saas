"use client";

import type { CategoryConfig } from "@/types/survey";

interface SubItemPickerProps {
  category: CategoryConfig;
  selectedItems: string[];
  onToggleItem: (categoryName: string, item: string) => void;
}

export default function SubItemPicker({
  category,
  selectedItems,
  onToggleItem,
}: SubItemPickerProps) {
  return (
    <div className="rounded-lg border border-border bg-white p-4">
      <h3 className="mb-3 font-semibold text-text">
        {category.icon} {category.name} - 세부 항목 선택
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.subItems.map((item) => {
          const isSelected = selectedItems.includes(item);
          return (
            <button
              key={item}
              onClick={() => onToggleItem(category.name, item)}
              className={`rounded-full px-3 py-1.5 text-sm transition-colors
                ${
                  isSelected
                    ? "bg-primary text-white"
                    : "bg-slate-100 text-text-light hover:bg-slate-200"
                }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}
