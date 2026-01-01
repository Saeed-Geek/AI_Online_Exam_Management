'use client'
import React from 'react'
import RadarCurved from './RadarCurved'

const RadarCustomChart = ({
  size = 208,
  circles = [
    {
      radius: 104,
      color: 'var(--color-Background-bg-secondary)',
      shadow: '0px 19px 46px rgba(128,78,236,0.06)',
      border: 'var(--color-Border-border-primary )',
      borderWidth: 1.5,
    },
    {
      radius: 80,
      color: 'var(--color-Background-bg-secondary)',
      shadow: '0px 12px 22px rgba(0,0,0,0.09)',
    },
    {
      radius: 64,
      color: 'var(--color-Background-bg-secondary)',
      shadow:
        '0px 16px 12px rgba(128,78,236,0.05), 0px 36px 24px rgba(128,78,236,0.07)',
    },
    {
      radius: 40,
      color: 'var(--color-Background-bg-secondary)',
      shadow:
        '0px 4px 4px rgba(128,78,236,0.04), 0px 8px 6px rgba(128,78,236,0.04), 0px 14px 12px rgba(128,78,236,0.05), 0px 35px 26px rgba(128,78,236,0.08)',
    },
  ],
  data = [0.7, 0.9, 0.6, 0.8, 0.5, 0.7], // normalized 0-1
  labels = [
    { label: "Fill in the blank", value: 0.7 },
    { label: "Grammar", value: 0.9 },
    { label: "Vocabulary", value: 0.6 },
    { label: "Logic", value: 0.8 },
    { label: "Creativity", value: 0.5 },
    { label: "Speed", value: 0.7 },
  ],
  axes = 6, // number of axes
}) => {
  const center = size / 2

  // Calculate polygon points
  const points = data
    .map((value, i) => {
      const angle = (Math.PI * 2 * i) / axes - Math.PI / 2
      const r = value * circles[0].radius
      const x = center + r * Math.cos(angle)
      const y = center + r * Math.sin(angle)
      return `${x},${y}`
    })
    .join(' ')

  // Calculate axes lines
  const axesLines = Array.from({ length: axes }, (_, i) => {
    const angle = (Math.PI * 2 * i) / axes - Math.PI / 2
    const x = center + circles[0].radius * Math.cos(angle)
    const y = center + circles[0].radius * Math.sin(angle)
    return { x, y,angle }
  })

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Background circles */}
      {circles.map((circle, idx) => (
        <div
          key={idx}
          className="absolute rounded-full"
          style={{
            width: circle.radius * 2,
            height: circle.radius * 2,
            left: center - circle.radius,
            top: center - circle.radius,
            background: circle.color,
            boxShadow: circle.shadow,
            border: circle.border ? `${circle.borderWidth}px solid ${circle.border}` : 'none',
          }}
        />
      ))}

      {/* Axes */}
      {axesLines.map((line, idx) => (
        <svg key={idx} className="absolute left-0 top-0" width={size} height={size}>
          <line
            x1={center}
            y1={center}
            x2={line.x}
            y2={line.y}
            stroke="var(--color-Border-border-primary)"
            strokeWidth="0.4"
          />
        </svg>
      ))}

<RadarCurved
  size={size}
  data={data}
  axes={axes}
  circleRadius={circles[0].radius}
    
/>
 {axesLines.map((line, i) => {
  const angle = line.angle
  const label = labels[i]?.label || ""
  const value = labels[i]?.value || 0

  // base outward push from circle
  const basePush = circles[0].radius + 25

  // outward direction
  let lx = center + Math.cos(angle) * basePush
  let ly = center + Math.sin(angle) * basePush

  // --- Direction-based balancing ---
  let align: "left" | "right" | "center" = "center"

  // Horizontal balance
  if (Math.cos(angle) > 0.35) {
    align = "left"
    lx += 50   // push extra to avoid touching circle
  } else if (Math.cos(angle) < -0.35) {
    align = "right"
    lx -= 50
  }

  // Vertical balance
  if (Math.sin(angle) > 0.35) {
    ly += 10 // bottom extra push
  } else if (Math.sin(angle) < -0.35) {
    ly -= 10 // top extra push
  }

  return (
    <div
      key={i}
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: lx,
        top: ly,
        textAlign: align
      }}
    >
      <div className="w-28 flex flex-col gap-1">
        <div className="text-[var(--color-Text-secondary)] text-sm leading-4">
          {label}
        </div>
        <div className="text-[var(--color-Text-primary)] text-base font-bold leading-5">
          {Math.round(value * 100)}%
        </div>
      </div>
    </div>
  )
})}




    </div>
  )
}

export default RadarCustomChart
