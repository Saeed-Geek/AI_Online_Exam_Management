'use client'
import React from 'react'

const RadarCurved = ({
  size = 208,
  
  data = [0.7, 0.9, 0.6, 0.8, 0.5, 0.7],
  axes = 6,
  circleRadius = 80,
  gradientFrom = "rgba(246,218,148,0.08)",
  gradientTo = "rgba(240,194,76,0.08)",
  pColor = "#804EEC",
  lColor = "#F0C24C",
  showDots = true,

  
}) => {
  const center = size / 2
   
  const points = data.map((value, i) => {
    const angle = (Math.PI * 2 / axes) * i - Math.PI / 2
    const r = value * circleRadius
    return { x: center + r * Math.cos(angle), y: center + r * Math.sin(angle) }
  })

  const getCurvedPath = (pts: { x: number; y: number }[]) => {
  if (pts.length < 2) return ''
  let d = `M ${pts[0].x},${pts[0].y}`

  for (let i = 0; i < pts.length; i++) {
    const curr = pts[i]
    const next = pts[(i + 1) % pts.length]

    // midpoint between current and next
    const cx = (curr.x + next.x) / 2
    const cy = (curr.y + next.y) / 2


    
    d += ` Q ${curr.x},${curr.y} ${cx},${cy}`
  }

  d += ' Z'
  return d
}
  const path = getCurvedPath(points)

  return (
    <svg width={size} height={size} style={{ position: 'absolute', left: 0, top: 0, zIndex: 10 }}>
      <defs>
        <linearGradient id={`gradient${lColor}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={gradientFrom} />
          <stop offset="100%" stopColor={gradientTo} />
        </linearGradient>
      </defs>

      <path
        d={path}
        fill={`url(#gradient${lColor})`}
        stroke={lColor}
        strokeWidth="1.5"
      />

      {showDots && points.map((pt, i) => (
        <circle
          key={i}
          cx={pt.x}
          cy={pt.y}
          r={2}
          fill="var(--color-Background-bg-secondary)"
          stroke={pColor}
          strokeWidth={1.3}
        />
      ))}
    </svg>
  )
}

export default RadarCurved
