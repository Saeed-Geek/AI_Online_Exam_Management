import React from 'react'

export default function Radiobullet()  {
  return (
    <div className="w-5 h-5 relative overflow-hidden">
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
    </div>
  )
}


