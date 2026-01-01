"use client";
import React, { useState } from "react";
import ArrowDown from "@/components/icons/arrowdown";
interface SelectFieldProps {
  label?: string;
  options: string[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SelectField({
  label = "",
  options = [],
  value,
  onChange,
  placeholder = "Select...",
  className = "",
}: SelectFieldProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (option: string) => {
    onChange?.(option);
    setOpen(false);
  };

  return (
    <div
      className={`w-full inline-flex flex-col justify-start items-start gap-1 relative ${className}`}
    >
      {/* Label */}
      {label && (
        <label className="text-[var(--color-Text-primary)] text-sm font-medium leading-4 font-['Host_Grotesk'] [text-shadow:_0px_1px_2px_rgb(20_28_36_/_0.04)]">
          {label}
        </label>
      )}

      {/* Trigger */}
      <div
        onClick={() => setOpen(!open)}
        className={`w-full px-3 py-2 rounded-lg bg-[var(--color-Background-bg-secondary)] 
          shadow-[0px_1px_2px_0px_rgba(9,15,13,0.10)]
          outline outline-1 outline-offset-[-1px] outline-[var(--color-Border-border-primary)]
          inline-flex justify-between items-center cursor-pointer select-none transition-all duration-150
          ${open ? "outline-[var(--color-Border-border-focused)]" : ""}
        `}
      >
        <span
          className={`text-base font-normal font-['Host_Grotesk'] leading-5 ${
            value
              ? "text-[var(--color-Text-secondary)]"
              : "text-[var(--color-Text-primary)]"
          }`}
        >
          {value || placeholder}
        </span>

        {/* Chevron arrow */}
        <ArrowDown />
      </div>

      {/* Dropdown menu */}
      {open && (
        <ul
          className="absolute left-0 top-[calc(100%+4px)] w-full z-10 
          bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)]
          rounded-lg shadow-[0px_4px_8px_0px_rgba(9,15,13,0.10)] overflow-hidden"
        >
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleSelect(option)}
              className={`px-3 py-2 text-sm font-['Host_Grotesk'] cursor-pointer transition-colors
                ${
                  value === option
                    ? "bg-[var(--color-Background-bg-primary-hover)] text-[var(--color-Text-primary)]"
                    : "text-[var(--color-Text-secondary)] hover:bg-[var(--color-Background-bg-secondary-hover)]"
                }
              `}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
