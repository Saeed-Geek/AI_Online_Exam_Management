"use client";

import React, { useState } from "react";

interface MessageFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: boolean;
}

export default function MessageField({
  label,
  helperText,
  error = false,
  className = "",
  maxLength = 250, // default maxLength
  ...props
}: MessageFieldProps) {
  const [value, setValue] = useState(props.value?.toString() ?? "");

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-[var(--color-Text-primary)] text-sm font-medium leading-4">
          {label}
        </label>
      )}

      {/* wrapper for counter */}
      <div className="relative w-full">
        <textarea
          {...props}
          maxLength={maxLength}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            props.onChange?.(e);
          }}
          className={`
            p-3 rounded-lg shadow-[0px_1px_2px_0px_rgba(9,15,13,0.10)]
            outline outline-1 outline-offset-[-1px] h-[111px]
            resize-none text-base leading-5 font-normal
            bg-[var(--color-Background-bg-secondary)] placeholder:text-[var(--color-Text-tertiary)] text-[var(--color-Text-primary)]
            ${error ? "outline-orange-500" : "outline-[var(--color-Border-border-primary)]"}
            w-full
            ${className}
          `}
        />

        {/* bottom-right counter */}
        <span className="absolute bottom-[12px] right-[12px] text-xs text-[var(--color-Text-tertiary)] pointer-events-none">
  {value.length} / {maxLength}
</span>
      </div>

      {helperText && (
        <div className="flex items-center gap-1">
          {/* Icon */}
          <div className="w-4 h-4 relative overflow-hidden">
            <div
              className={`
                w-3 h-3 left-[2px] top-[2px] absolute outline outline-[1.20px] outline-offset-[-0.60px]
                ${error ? "outline-orange-500" : "outline-[var(--color-Icon-secondary)]"}
              `}
            ></div>
            <div
              className={`
                w-0 h-[4.93px] left-[8px] top-[5.53px] absolute outline outline-[1.20px] outline-offset-[-0.60px]
                ${error ? "outline-orange-500" : "outline-[var(--color-Icon-secondary)]"}
              `}
            ></div>
          </div>

          <span
            className={`
              text-sm font-normal leading-4
              ${error ? "text-orange-500" : "text-[var(--color-Text-secondary)]"}
            `}
          >
            {helperText}
          </span>
        </div>
      )}
    </div>
  );
}
