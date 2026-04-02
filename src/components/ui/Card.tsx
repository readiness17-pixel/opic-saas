import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
}

export default function Card({
  selected = false,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-lg border bg-white p-4 transition-all
        ${
          selected
            ? "border-primary ring-2 ring-primary/20 shadow-md"
            : "border-border hover:border-slate-300 hover:shadow-sm"
        }
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
