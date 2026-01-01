import React from "react";

export default function ProgressBars({ level = 0 }) {
  const maxBars = 4;
  const filledBars = Math.floor(level / 25); // 0–4

  return (
    <ul className="flex gap-1 items-center">
      {Array.from({ length: maxBars }).map((_, i) => (
        <li
          key={i}
          className={`w-4 h-1.5 rounded-full transition-colors ${
            i < filledBars ? "bg-[#804EEC]" : "bg-[var(--color-Button-primary-disabled)]"
          }`}
        ></li>
      ))}
      <span className="x-small-regular text-[var(--color-Text-secondary)] ml-1">{level}%</span>
    </ul>
  );
}
