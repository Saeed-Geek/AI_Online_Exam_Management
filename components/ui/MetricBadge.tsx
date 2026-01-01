import React from 'react'

const MetricBadge = ({
value = "87%",
size = 80,
primaryColor = "Primary-600",
secondaryColor = "Blue-500",
textColor = "Text-primary",
}) => {
  const outer = size + 30;
const offset = -((outer - size) / 2);


return (
<div
className="relative"
style={{ width: size, height: size }}
>
{/* Secondary Background Ring */}
<div
className={`absolute rounded-full bg-Background-bg-secondary outline outline-[3px] outline-offset-[-1.5px] outline-Border-border-primary`}
style={{ width: outer, height: outer, left: offset, top: offset }}
/>


{/* Inner Base Shadow Layer */}
<div
className={`absolute rounded-full bg-Background-bg-secondary`}
style={{
width: size,
height: size,
left: 0,
top: -4,
boxShadow:
"0px 2.8px 2.2px rgba(179,158,158,0.02), 0px 6.65px 5.32px rgba(179,158,158,0.03), 0px 12.52px 10.02px rgba(179,158,158,0.04), 0px 22.34px 17.87px rgba(179,158,158,0.04), 0px 41.78px 33.42px rgba(179,158,158,0.05), 0px 100px 80px rgba(179,158,158,0.07)",
}}
/>


{/* Primary Ring */}
<div
className={`absolute rounded-full bg-${secondaryColor} outline outline-[6px] outline-offset-[-3px] outline-${primaryColor}`}
style={{
width: outer,
height: outer,
left: offset,
top: offset,
boxShadow:
"0px 41.77px 33.42px rgba(129,78,234,0.16), 0px 100px 80px rgba(129,78,234,0.20)",
}}
/>


        {/* Accent Ring */}
        <div
        className="absolute rounded-full outline outline-[6px] outline-offset-[-3px] outline-Pink-600"
        style={{
        width: outer,
        height: outer,
        left: offset,
        top: offset,
        boxShadow:
        "0px 2.8px 2.2px rgba(255,117,229,0.12), 0px 6.65px 5.32px rgba(255,117,229,0.10), 0px 12.52px 10.02px rgba(255,117,229,0.12), 0px 22.34px 17.87px rgba(255,117,229,0.12), 0px 41.77px 33.42px rgba(255,117,229,0.16), 0px 100px 80px rgba(255,117,229,0.20)",
        }}
        />


        {/* Value */}
        <div
        className={`absolute font-bold text-2xl text-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-${textColor}`}
        >
        {value}
        </div>
    </div>
);
}

export default MetricBadge
