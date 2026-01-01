import React from 'react'
import Smallbutton from './Smallbutton'
interface TableProps {
  number: number;
  label: string;
  bgColor?: string;
   textColor?: string; 
   borderColor?: string; 
   className?: string;
   icon?: React.ReactNode
}
const CardImpact:React.FC<TableProps> = ({
  number,
  label="",
  bgColor = "",
  textColor = "",
  borderColor = "",
  className = "",
  icon
}) => {
  return (
    <div
      className={`
        p-6 rounded-xl outline outline-1 outline-offset-[-1px] outline-[var(--color-Border-border-focused)]
        gap-2
         w-full
        ${bgColor} ${textColor} ${borderColor}
        ${className}
      `}
    >
        <ul className="flex  items-center justify-between">
            <li><h1 className='heading-h1 text-[var(--color-Text-primary)]'>{number}</h1></li>
            <li><Smallbutton label="" variant='secondary' icon={icon} className='!p-3 w-[48px] h-[48px]' /></li>
        </ul>
      <p className="large-medium text-[var(--color-Text-secondary)]">
        {label}
      </p>
    </div>
  )
}

export default CardImpact