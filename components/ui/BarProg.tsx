import React from "react";

const BarProg = ({ value = 0 }) => {
  // Determine number of active bars
  let activeBars = 0;
  if (value === 100) activeBars = 3;
  else if (value >= 50) activeBars = 2;
  else if (value >= 25) activeBars = 1;
  else activeBars = 0;

  // Bar positions and sizes (bottom → middle → top)
  const bars = [
    { w: "w-[2.63px]", h: "h-1", left: "left-[1.92px]", top: "top-[9.86px]" }, // bottom
    { w: "w-[2.63px]", h: "h-1.5", left: "left-[6.69px]", top: "top-[7.48px]" }, // middle
    { w: "w-[2.63px]", h: "h-3", left: "left-[11.45px]", top: "top-[1.92px]" }, // top
  ];

  return (
    <div className="w-4 h-4 relative overflow-hidden">
      {bars.map((bar, i) => (
        <div
          key={i}
          className={`${bar.w} ${bar.h} ${bar.left} ${bar.top} absolute ${
            i < activeBars ? "bg-[#804EEC]" : "bg-[#E6DCFB]"
          }`}
        ></div>
      ))}
    </div>
  );
};

export default BarProg;
