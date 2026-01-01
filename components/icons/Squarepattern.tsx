
import React, { useRef, useEffect, useState } from "react";
interface SquarepatternProps {
  size?: number;
  strength?: number;
  color?: string;
  b?:string
}
const Squarepattern:React.FC<SquarepatternProps> = ({ size = 6, strength = 0.5,color="#fff", b="#000" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 300, height: 120 });

  // Update SVG size dynamically
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    console.log(containerRef.current);
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

   const idRef = useRef({
    grid: `grid-${Math.random().toString(36).substr(2, 9)}`,
    fade: `fade-${Math.random().toString(36).substr(2, 9)}`,
  });
  // Determine square size
   // medium default
                                                                                      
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

          {/* Smooth Edge Fade */}
          <radialGradient id={idRef.current.fade} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="50%" stopColor={color} stopOpacity="0.05" />
            <stop offset="65%" stopColor={color} stopOpacity="0.15" />
            <stop offset="75%" stopColor={color} stopOpacity="0.35" />
            <stop offset="85%" stopColor={color} stopOpacity="0.6" />
            <stop offset="95%" stopColor={color} stopOpacity="0.85" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </radialGradient>
        </defs>

        {/* Grid */}
        <rect width="100%" height="100%" fill={`url(#${idRef.current.grid})`} />

        {/* Edge Fade */}
        <rect width="100%" height="100%" fill={`url(#${idRef.current.fade})`} />
      </svg>
    </div>
  );
};

export default Squarepattern;
