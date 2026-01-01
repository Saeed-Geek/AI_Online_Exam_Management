import React, { memo } from "react";

const ProgressChartSVG = ({
  progress = 0.50,   // Purple progress (0-1)
  gap = 0.04,        // Gap fraction (0-1)
  arcStrokeWidth = 5.8,   // Thickness of purple & pink arcs
  grayStrokeWidth = 3,   // Thickness of gray base
  size = 112,        // SVG width/height
}) => {
  const radius = (size - arcStrokeWidth) / 2; // adjust radius for thicker arcs
  const circumference = 2 * Math.PI * radius;

  const remaining = 1 - progress;            
  const pinkFraction = remaining - 2 * gap;   
  const pinkLength = circumference * pinkFraction;
  const pinkOffset = circumference * progress + (circumference * gap);

  return (
    <svg width={size} height={size} className="w-28 h-28 ">
             <circle
        cx={size / 2}
        cy={size / 2}
        r={radius - grayStrokeWidth /2} // leave some space inside
        fill="var(--color-Background-bg-secondary)"
      
        strokeWidth="1"
      />
    
      {/* Gray base circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="var(--color-Border-border-primary)"
        strokeWidth={grayStrokeWidth}
        fill="transparent"
      />
        
      {/* Pink remaining arc */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="rgb(255,117,229)"
        strokeWidth={arcStrokeWidth}
        fill="transparent"
        strokeDasharray={`${pinkLength} ${circumference - pinkLength}`}
        strokeDashoffset={-pinkOffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{
    filter: `
      drop-shadow(0px 2.77px 2.21px rgba(255,117,229,0.12))
      drop-shadow(0px 6.65px 5.32px rgba(255,117,229,0.10))
      drop-shadow(0px 12.52px 10.02px rgba(255,117,229,0.12))
     
     
    `,
  }}
      />

      
       <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="rgb(129,78,234)"
        strokeWidth={arcStrokeWidth}
        fill="transparent"
        strokeDasharray={`${circumference * progress} ${circumference}`}
        strokeDashoffset={0}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        
      />

      {/* Inner hollow circle */}
      {/* <circle
  cx={size / 2}
  cy={size / 2}
  r={radius - arcStrokeWidth - 7} // slightly smaller than arcs
  fill="var(--color-Background-bg-secondary)"
  stroke="transparent"
  style={{
    filter: `
      drop-shadow(0px 2.77px 2.21px rgba(179,158,158,0.02))
      drop-shadow(0px 6.65px 5.32px rgba(179,158,158,0.03))
      drop-shadow(0px 12.52px 10.02px rgba(179,158,158,0.04))
      drop-shadow(0px 22.34px 17.87px rgba(179,158,158,0.04))
      drop-shadow(0px 41.78px 33.42px rgba(179,158,158,0.05))
      drop-shadow(0px 100px 80px rgba(179,158,158,0.07))
    `,
  }} */}
{/* /> */}
   
        </svg>
  );
};

export default ProgressChartSVG
