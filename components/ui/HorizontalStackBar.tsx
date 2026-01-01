import { memo } from "react";

type Segment = {
  value: number;  // 0–100
  color: string;  // Tailwind bg-* class
};

interface SegmentedBarProps {
  title: string;
  segments: Segment[];
  passMark?: number; // optional
}

export default memo(function HorizontalStackBar({ title, segments, passMark }: SegmentedBarProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const normalized = segments.map(s => ({
    ...s,
    percent: s.value
  }));
  const remaining = Math.max(0, 100 - total);

  // ticks
  const ticks = [0,10,20,30,40,50,60,70,80,90,100];

  return (
    <div className="flex flex-col w-full gap-1 relative z-20">
      <div className="flex items-center gap-2 w-full relative">
        {/* Label */}
        <div className=" w-[90px] justify-start">
  <h1 className="text-[var(--color-Text-secondary)] text-base font-normal w-[90px]">{title}</h1>
  {/* {passMark !== undefined && (
    <div className="text-black text-xs mt-3">Pass Marks</div>
  )} */}
</div>

        {/* Gray Base Bar */}
        <div className="w-full h-4 bg-[var(--color-Background-bg-primary)] relative rounded-lg">
          {/* Colored segments */}
          <div className="absolute inset-0 flex gap-[0.2px] ">
            {normalized.map((seg, i) => (
              <div
                key={i}
                className={`h-full ${seg.color} rounded-lg`}
                style={{ width: `${seg.percent}%` }}
              />
            ))}

            {/* Fill remaining with gray if total < 100% */}
            {remaining > 0 && (
              <div
                className="h-full bg-[var(--color-Background-bg-primary)]"
                style={{ width: `${remaining}%` }}
              />
            )}
          </div>

         
       
        </div>
      </div>


    </div>
  );
});
