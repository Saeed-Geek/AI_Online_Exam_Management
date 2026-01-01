import React, { useEffect, useRef, useState } from "react";

export const SquarepatternAuth = ({
  size = 6,
  strength = 0.5,
  color = "#fff",
  b = "#000",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 300, height: 120 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const idRef = useRef({
    grid: `grid-${Math.random().toString(36).substr(2, 9)}`,
    fade: `fade-${Math.random().toString(36).substr(2, 9)}`,
    mask: `mask-${Math.random().toString(36).substr(2, 9)}`,
  });

  return (
    <div ref={containerRef} style={{ width: "100%", height: "100%" }}>
      <svg
        width={dimensions.width}
        height={dimensions.height}
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Grid Pattern */}
          <pattern
            id={idRef.current.grid}
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${size} 0 L 0 0 0 ${size}`}
              fill="none"
              stroke={b}
              strokeWidth="0.5"
              strokeOpacity={strength}
            />
          </pattern>

          {/* Radial Gradient positioned at bottom */}
          <radialGradient
            id={idRef.current.fade}
            cx="50%"
            cy="100%"   // bottom center
            r="50%"
          >
            <stop offset="0%" stopColor={color} stopOpacity={0} />
            <stop offset="100%" stopColor={color} stopOpacity={1} />
          </radialGradient>

          {/* Mask to only show gradient on bottom half */}
          <mask id={idRef.current.mask}>
            <rect x="0" y="0" width="100%" height="50%" fill="white" /> {/* top half transparent */}
            <rect x="0" y="50%" width="100%" height="50%" fill="black" /> {/* bottom half visible */}
          </mask>
        </defs>

        {/* Grid */}
        <rect width="50%" 
        height="100%"
         x={dimensions.width * 0.25}   // shift right by 25% of total width
        y={0}
        fill={`url(#${idRef.current.grid})`}  />


      </svg>
    </div>
  );
};
