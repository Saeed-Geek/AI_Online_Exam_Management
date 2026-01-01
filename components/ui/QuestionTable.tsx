import React from 'react'
import Button from './Button'
import Checkbox from './Checbox'
import Smallbutton from './Smallbutton'
import Delete from '../icons/Delete'
import Edit from '../icons/Edit'
import Eye from '../icons/Eye'
import ProgressBars from './ProgressBars'

const QuestionTable = ({
  
 item
}: any) => {
  return (
    <>
    <tr className="h-16 bg-[var(--color-Background-bg-secondary)] border-b border-[var(--color-Border-border-primary)] ">

      {/* No + Checkbox */}
      <td className="px-3">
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
          {item.Tags}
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
          {item.Category}
        </span>
      </td>

      {/* Upload Time */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.Qtype}
        </span>
      </td>

    
    <td className="px-3">
        <ProgressBars level={item.ErrorRate} />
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

export default QuestionTable
