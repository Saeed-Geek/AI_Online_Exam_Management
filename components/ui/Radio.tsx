import React, { useState } from "react";

export default function Radio() {
  const [active, setActive] = useState(false);

  return (
    <div
      onClick={() => setActive(!active)}
      className="w-5 h-5 relative overflow-hidden cursor-pointer"
    >
      {/* ✅ ACTIVE STATE */}
      {active ? (
        <>
          {/* Outer active purple circle */}
          <div
            className="
              absolute left-[2px] top-[2px]
              w-4 h-4
              bg-[#804EEC]
              hover:bg-[#683FC0]
              rounded-[96px]
              shadow-[inset_0px_2px_2px_0px_rgba(22,38,100,0.32)]
              hover:border-t hover:border-[#4F3094]
              hover:shadow-none
              focus:bg-[#4F3094]
              focus:shadow-none
              focus:border-t
            "
          ></div>

          {/* Inner white circle */}
          <div
            className="
              absolute left-[6px] top-[6px]
              w-2 h-2
              bg-white rounded-full
              shadow-[0px_2px_2px_0px_rgba(27,28,29,0.12)]
              shadow-[inset_0px_-2px_3px_0px_rgba(207,209,211,1)]
              border border-white
            "
          ></div>
        </>
      ) : (
        /* ✅ INACTIVE STATE */
        <>
          {/* Outer gray layer */}
          <div
            className="
              absolute left-[2px] top-[2px]
              w-4 h-4
              bg-[var(--color-Border-border-primary)]
              hover:bg-[var(--color-Border-border-secondary)]
              focus:bg-[#9971F0]
              rounded-[96px]
            "
          ></div>

          {/* Inner gray circle */}
          <div
            className="
              absolute left-[4px] top-[4px]
              w-3 h-3
              bg-[var(--color-Background-bg-secondary)]
                focus:bg-[#F2EDFD]
              rounded-full
              shadow-[0px_2px_2px_0px_rgba(27,28,29,0.12)]
            "
          ></div>
        </>
      )}
    </div>
  );
}
