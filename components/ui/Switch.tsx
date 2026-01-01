"use client";
import React, { useState } from "react";

export default function Switch() {
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

  return (
    <div
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={() => setActive(!active)}
      className="w-8 h-5 relative cursor-pointer transition-all duration-300 group"
    >
      {/* ==== Outer Track ==== */}
      <div
        className={`
          absolute left-[2px] top-[2px] w-7 h-4 rounded-[96px] transition-all duration-150
          ${
            // Active + Pressed
            active && pressed
              ? "bg-[#9D7AF2] border-t border-[#804EEC] shadow-[inset_0px_4px_4px_0px_rgba(15,15,16,0.12)]"
              // Active (normal + hover)
              : active
              ? "bg-[#804EEC] border-t border-[#683FC0] shadow-[inset_0px_4px_4px_0px_rgba(15,15,16,0.12)] group-hover:bg-[#683FC0]"
              // Pressed only (non-active)
              : pressed
              ? "bg-[var(--color-Border-border-disabled)] shadow-[inset_0px_4px_4px_0px_rgba(15,15,16,0.06)]"
              // Default / hover
              : "bg-[var(--color-Background-bg-primary)] border-t border-[var(--color-Background-bg-secondary-hover)] shadow-[inset_0px_4px_4px_0px_rgba(15,15,16,0.06)] group-hover:bg-[var(--color-Border-border-primary)]"
          }
        `}
      ></div>

      {/* ==== Middle Knob ==== */}
      <div
        className={`
          absolute rounded-[56px] border-l border-r border-b border-[var(--color-Background-bg-secondary)]
          transition-all duration-150
          ${
            // Active + Pressed
            active && pressed
              ? "w-[10px] h-[10px] left-[16px] top-[5px] bg-white shadow-[0px_2px_4px_0px_rgba(22,38,100,0.08),0px_4px_8px_0px_rgba(22,38,100,0.08),0px_6px_10px_0px_rgba(22,38,100,0.08),inset_0px_-3px_3px_0px_rgba(228,229,231,1.00)]"
              // Active (normal + hover)
              : active
              ? "w-3 h-3 left-[16px] top-[4px] bg-white group-hover:bg-[#f5f5f5] shadow-[0px_2px_4px_0px_rgba(22,38,100,0.08),0px_4px_8px_0px_rgba(22,38,100,0.08),0px_6px_10px_0px_rgba(22,38,100,0.08),inset_0px_-3px_3px_0px_rgba(228,229,231,1.00)]"
              // Pressed only (non-active)
              : pressed
              ? "w-[10px] h-[10px] left-[6px] top-[5px] bg-[var(--color-Background-bg-secondary)] shadow-[0px_2px_4px_0px_rgba(27,28,29,0.02),0px_6px_10px_0px_rgba(27,28,29,0.06),inset_0px_-3px_3px_0px_rgba(228,229,231,0.48)]"
              // Default / hover
              : "w-3 h-3 left-[4px] top-[4px] bg-[var(--color-Background-bg-secondary)] shadow-[0px_2px_4px_0px_rgba(27,28,29,0.02),0px_6px_10px_0px_rgba(27,28,29,0.06),inset_0px_-3px_3px_0px_rgba(228,229,231,0.48)]"
          }
        `}
      ></div>

      {/* ==== Inner Dot ==== */}
      <div
        className={`
          absolute rounded-[56px] transition-all duration-150
          shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)]
          ${
            // Active + Pressed
            active && pressed
              ? "w-1 h-1 left-[19px] top-[8px] bg-[#9D7AF2]"
              // Active (normal + hover)
              : active
              ? "w-1 h-1 left-[20px] top-[8px] bg-[#804EEC] group-hover:bg-[#683FC0]"
              // Pressed only (non-active)
              : pressed
              ? "w-1 h-1 left-[9px] top-[8px] bg-[var(--color-Border-border-disabled)]"
              // Default / hover
              : "w-1 h-1 left-[8px] top-[8px] bg-[var(--color-Background-bg-primary)] group-hover:bg-[var(--color-Border-border-primary)]"
          }
        `}
      ></div>
    </div>
  );
}
