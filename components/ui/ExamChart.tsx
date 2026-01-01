'use client';

import React from 'react';
import ParentSize from '@visx/responsive/lib/components/ParentSize';

import { scaleLinear, scaleBand } from '@visx/scale';
import { Bar, LinePath } from '@visx/shape';
import { AxisBottom, AxisLeft } from '@visx/axis';
import { curveMonotoneX } from '@visx/curve';

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const barValues = [24,32,16,16,32,36,40,28,20,16,24,40];
const lineValues = [20,30,15,10,28,32,35,25,18,12,20,40];

const width = 520;
const height = 224;
const margin = { top: 16, right: 16, bottom: 32, left: 32 };

function Chart({ width, height }: { width: number; height: number })  {
  // Scales
  const xScale = scaleBand<string>({
    domain: months,
    range: [margin.left, width - margin.right],
    padding: 0.2,
  });

  const yScale = scaleLinear({
    domain: [0, 40],
    range: [height - margin.bottom, margin.top],
  });

  // Line path coordinates
  const linePoints = months.map((month, i) => ({
    x: xScale(month)! + xScale.bandwidth() / 2,
    y: yScale(lineValues[i]),
  }));

  return (
    <svg width={width} height={height}>
      {/* Grid lines */}
      {[0, 10, 20, 30, 40].map((tick) => (
        <line
          key={tick}
          x1={margin.left}
          x2={width - margin.right}
          y1={yScale(tick)}
          y2={yScale(tick)}
          stroke="#D1D5DB"
          // 👈 removes vertical line

        />
      ))}

      {/* Bars */}
     {months.map((month, i) => {
  const bw = xScale.bandwidth();
  const barWidth = bw * 0.4; // thinner bar
  const barX = xScale(month)! + (bw - barWidth) / 2; // centered

  const barHeight = height - margin.bottom - yScale(barValues[i]);

  return (
    <Bar
      key={month}
      x={barX}
      y={yScale(barValues[i])}
      width={barWidth}
      height={barHeight}
      fill="var(--color-Background-bg-primary)"
      rx={4}
    />
  );
})}


      {/* Smooth line */}
      <LinePath
        data={linePoints}
        x={(d) => d.x}
        y={(d) => d.y}
        stroke="#804EEC"
        strokeWidth={2}
        curve={curveMonotoneX}
        fill="none"
        style={{
          filter: ` drop-shadow(0px 6px 12px rgba(128, 78, 236, 0.35))
    drop-shadow(0px 12px 20px rgba(128, 78, 236, 0.25))`,
        }}
      />

      {/* Custom markers */}
      {linePoints.map((p,i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={4}
          fill="#f5f5f5"
          stroke="#804EEC"
          strokeWidth={3}
          style={{
            filter: `drop-shadow(0px 4px 3px rgba(128,78,236,0.25))
    drop-shadow(0px 8px 6px rgba(128,78,236,0.20))
    drop-shadow(0px 12px 8px rgba(128,78,236,0.18))`,
          }}
        />
      ))}

      {/* X-axis */}
      <AxisBottom
        scale={xScale}
        top={height - margin.bottom}
        tickFormat={(d) => `${d}`}
        tickLabelProps={() => ({ fill: '#6B7280', fontSize: 12, fontFamily: 'Host_Grotesk' })}
        
        stroke="#D1D5DB"
        tickStroke="#D1D5DB"
      />

      {/* Y-axis */}
      <AxisLeft
        scale={yScale}
        left={margin.left-4}
        tickValues={[0,10,20,30,40]}
        
        tickLabelProps={() => ({ fill: '#6B7280', fontSize: 12, fontFamily: 'Host_Grotesk' ,textAnchor: 'middle', // centers horizontally
    dy: '0.33em', })}
        stroke="#D1D5DB"
        tickStroke="transparent"
          hideAxisLine={true}   // 👈 removes vertical line

      />
    </svg>
  );
};

export default function ExamChart() {
  return (
    <ParentSize>
      {({ width, height }) => <Chart width={width} height={height || 200} />}
    </ParentSize>
  );
}
