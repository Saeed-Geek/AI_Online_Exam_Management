import React from "react";
import ActiveRadio from "./ActiveRadio";
import RghtUpLineGreen from "../icons/RghtUpLineGreen";

interface StatItem {
  label: string;
  value: string | number;
  color: string; // Tailwind color utility (e.g. "bg-Primary-600")
}

interface RegistrationStatsCardProps {
  title?: string;
  value?: string;
  percentageChange?: string;
  indicatorColor?: string;

  bars?: {
    width: string;        // e.g. "w-40"
    from: string;         // gradient from
    to: string;           // gradient to
  }[];

  items?: StatItem[];
}

const RegistrationStatsCard = ({
  title = "Number of people registered",
  value = "42.647,94",
  percentageChange = "9.64%",
  indicatorColor = "outline-Success-600",

  bars = [
    { width: "w-40", from: "from-violet-400", to: "to-violet-500" },
    { width: "w-24", from: "from-pink-300", to: "to-fuchsia-500" },
    { width: "w-14", from: "from-teal-200", to: "to-teal-400" }
  ],

  items = [
    { label: "Total Registration Student", value: "7.674", color: "bg-Primary-600" },
    { label: "Total Registration Online Exam", value: "64", color: "bg-Success-600" },
    { label: "Total Registration People", value: "435", color: "bg-Pink-600" }
  ]

}: RegistrationStatsCardProps) => {
  return (
    <div className="flex justify-center">
        <div className=" flex flex-col gap-4">

      {/* Top Section */}
      <div className="flex justify-between items-end w-full">
        <div className="w-60 flex flex-col gap-1.5">
          <div className="text-[var(--color-Text-secondary)] small-regular">{title}</div>
          <div className="text-[var(--color-Text-secondary)] text-2xl font-bold">{value}</div>
        </div>

        {/* Percentage Indicator */}
        <div className="flex items-center gap-1">
          <RghtUpLineGreen/>
          <h1 className="text-[#58BBAC] text-sm font-normal">{percentageChange}</h1>
        </div>
      </div>

      {/* Bars */}
      <div className="flex flex-col gap-3.5 w-full">
        <div className="flex items-center gap-1 w-full">
          {bars.map((bar, idx) => (
            <div
              key={idx}
              className={`${bar.width} h-10 bg-gradient-to-b ${bar.from} ${bar.to} rounded-md`}
            />
          ))}
        </div>

        {/* Stats Items */}
        <div className="flex flex-col gap-3 w-full">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center w-full"
            >
              <div className="flex items-center gap-1">
                {/* Color Bubble */}
                <ActiveRadio bg={`${item.color}`} />

                <h1 className="text-[var(--color-Text-secondary)] text-sm font-normal">
                  {item.label}
                </h1>
              </div>

              <div className="text-right text-[var(--color-Text-secondary)] text-lg font-bold">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
    </div>
  );
};

export default RegistrationStatsCard;
