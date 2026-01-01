import React from 'react'
interface TableProps {
  headers: string[];
  row: string[];
}

const Examtable :React.FC<TableProps> = ({headers, row}) => {
  return (
    <div className=" inline-flex flex-col justify-start items-center gap-3.5 w-full">
      {/* Header */}
      <div className="w-full px-5 py-3.5 bg-[var(--color-Background-bg-primary)] rounded-md flex justify-between items-center gap-2.5 overflow-hidden">
        {headers.map((header, index) => (
          <div
            key={index}
            className="text-[var(--color-Text-primary)] text-base font-medium font-['Host_Grotesk'] leading-5"
          >
            {header}
          </div>
        ))}
      </div>

      {/* Row */}
      <div className="w-full inline-flex justify-between items-center px-10">
        {row.map((cell, index) => (
          <div
            key={index}
            className="text-[#E38635] text-base font-normal font-['Host_Grotesk'] leading-5"
          >
            {cell}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Examtable