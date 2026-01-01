import React from 'react'
import Search from '../icons/Search'

export default function Search_Input({
  showShortcut = true,
  className = "",
  ...props
}) {
  return (
    <div
      className={`w-52 p-2 bg-[var(--color-Background-bg-secondary)] rounded-lg 
      outline outline-1 outline-[var(--color-Border-border-primary)] 
      inline-flex flex-col gap-2.5 w-full ${className}`}
    >
      <div className="w-full flex justify-between items-center">

        <div className="flex items-center gap-2 w-full">
          <Search />

          <input
            className="bg-transparent outline-none text-[var(--color-Text-secondary)] placeholder:text-[var(--color-Text-primary)] text-sm font-normal font-['Host_Grotesk'] leading-4 w-full"
            placeholder="Search..."
            {...props}
          />
        </div>

        {showShortcut && (
          <div className="h-6 px-1.5 bg-[var(--color-Background-bg-secondary)] rounded shadow-[0_1px_2px_rgba(24,35,34,0.06),_0_1px_3px_rgba(24,35,34,0.10)] flex items-center justify-center">
            <span className="text-[var(--color-Icon-secondary)] text-sm font-medium font-['Host_Grotesk'] leading-5">
              ⌘
            </span>
          </div>
        )}

      </div>
    </div>
  )
}
