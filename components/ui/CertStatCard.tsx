import React from 'react'
import RghtUpLineGreen from '../icons/RghtUpLineGreen';

interface CertStatCardProps {
  label?: string;
  percentage?: string;
  numberLabel?: string;
  gradientFrom?: string;
  gradientTo?: string;
  icon?: React.ReactNode;
}

const CertStatCard = ({
  label = "Templates",
  percentage = "30%",
  numberLabel = "Number 12",
  gradientFrom = "from-teal-200",
  gradientTo = "to-teal-400",
  icon = <RghtUpLineGreen />
}: CertStatCardProps) => {
  return (
    <div className=" flex flex-col justify-start items-start gap-2">

      {/* Top Section */}
      <div className="w-full flex flex-col justify-start items-start gap-1.5">
        <div className="text-[var(--color-Text-secondary)] x-small-regular">
          {label}
        </div>
        <div className="text-[var(--color-Text-primary)] text-lg font-bold leading-6">
          {percentage}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="w-full flex flex-col justify-start items-start gap-2">
        
        {/* Background bar container */}
        <div className={`w-full h-32 relative  rounded-md`}>
          
          {/* Filled percentage bar */}
          <div
            className={`absolute bottom-0 left-0 w-full bg-gradient-to-b ${gradientFrom} ${gradientTo} rounded-md`}
            style={{ height: percentage }}
          />
        </div>

        <ul className="w-full flex justify-between items-center">
          <li className="text-[var(--color-Text-primary)] x-small-regular">
            {numberLabel}
          </li>
          <li>{icon}</li>
        </ul>
      </div>
    </div>
  );
};

export default CertStatCard;
