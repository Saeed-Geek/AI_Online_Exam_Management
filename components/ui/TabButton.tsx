import React from "react";

interface TabButtonProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ label, active = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="relative inline-flex flex-col items-center px-3 py-[13px]"
    >
      <span
        className={`text-sm font-medium ${active ? "text-[#9971F0]" : "text-[var(--color-Text-secondary)]"}`}
      >
        {label}
      </span>
      {active && (
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#9971F0]" />
      )}
    </button>
  );
};

export default TabButton;
