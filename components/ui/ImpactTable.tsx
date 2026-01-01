import Edit from '../icons/Edit';
import Eye from '../icons/Eye';
import Delete from '../icons/Delete';
import React from 'react'
import Checkbox from './Checbox';
import Smallbutton from './Smallbutton';
import Chip from './Chip';
export interface TableRowProps {
  Title: string;
  ImportTime: string;
  Author: string
  ImportDate: string;
  Imported: React.ReactNode;
  
  
}
const ImpactTable = ({
  
  item
}: any) => {
  return (
    <>
    <tr className="h-16 bg-[var(--color-Background-bg-secondary)] border-b border-[var(--color-Border-border-primary)] ">

      {/* No + Checkbox */}
      <td className="px-3 w-[422px]">
        <div className="flex items-center gap-3">
          <Checkbox />
          <h1 className="text-base font-medium text-[var(--color-Text-primary)] line-clamp-1 ">
          {item.Title}
        </h1>
       </div>
      </td>

      {/* Desc */}
      <td className="px-3 ">
        <h1 className="text-base font-medium text-[var(--color-Text-primary)] line-clamp-1 ">
          {item.ImportTime}
        </h1>
      </td>

    <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.Author}
        </span>
      </td>

      {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.ImportDate}
        </span>
      </td>

      {/* Upload Time */}
      <td className="px-3">
        <Chip label={item.Imported.label} bgColor={item.Imported.bgColor} borderColor={item.Imported.borderColor} className={item.Imported.className}  />
      </td>

    
 
      {/* Action buttons */}
      <td className="px-3">
        <div className="flex items-center gap-2">
                  
          <Smallbutton variant="secondary" icon={<Delete />} />
          <Smallbutton variant="secondary" icon={<Edit />} />
          <Smallbutton variant="secondary" icon={<Eye />} />
        </div>
      </td>

    </tr>
   </>
  )
}

export default ImpactTable