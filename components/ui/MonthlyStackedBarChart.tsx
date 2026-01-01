import MONDATA from '@/components/tabs/stat/MONDATA.json'
type Segment = {
  value: number; // percentage (0–100)
  color: string; // Tailwind bg-* class
  borderColor: string; // Tailwind border-* class
};

interface VerticalStackbarProps {
  width?: string;   // e.g., "w-6"
  height?: string;  // e.g., "h-52"
  segments: Segment[];
  label?: string;   // X-axis label
}

function VerticalStackbar({ width = "w-6", height = "h-52", segments, label }: VerticalStackbarProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  let accumulated = 0;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`relative ${width} ${height} `}>
        {segments.map((seg, idx) => {
          const style = {
            height: `${(seg.value) }%`,
            bottom: `${accumulated}%`,
          };
          accumulated += seg.value

          return (
            <div
              key={idx}
              className={`absolute left-0 w-full rounded border z-10 ${seg.color} ${seg.borderColor}`}
              style={style}
            />
          );
        })}

        {/* Vertical dashed pole */}
        <div
          className="absolute w-0 border-l border-dashed border-[var(--color-Border-border-primary)] z-5"
          style={{ height: "100%", left: "50%", top: 0 }}
        />
      </div>

      {/* X-axis label */}
      {label && (
        <div className="text-[var(--color-Text-secondary)] text-sm font-normal mt-1">
          {label}
        </div>
      )}
    </div>
  );
}
interface MonthlyChartProps {
 
  width?: string;
  height?: string;
  gap?: string;
}

export default function MonthlyStackedBarChart({width = "w-6", height = "h-52", gap = "gap-4" }: MonthlyChartProps) {
  return (
    <div className={`flex justify-between items-end ${gap}`}>
      {MONDATA.map((monthData) => (
        <VerticalStackbar
          key={monthData.month}
          width={width}
          height={height}
          segments={monthData.segments}
          label={monthData.month}
        />
      ))}
    </div>
  );
}