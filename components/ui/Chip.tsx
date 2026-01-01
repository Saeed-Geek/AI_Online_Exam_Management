// components/ui/Chip.jsx
import React from "react";

const Chip = ({
  label="",
  bgColor = "",
  textColor = "",
  borderColor = "",
  className = "",
}) => {
  return (
    <div
      className={`
        px-3 py-1 rounded-md 
        inline-flex justify-center items-center gap-2
         
        ${bgColor} ${textColor} ${borderColor}
        ${className}
      `}
    >
      <span className="text-sm font-medium leading-4">
        {label}
      </span>
    </div>
  );
};

export default Chip;
