import React from 'react'
import Checkbox from './Checbox';
import Smallbutton from './Smallbutton';
import Delete from '../icons/Delete';
import Edit from '../icons/Edit';
import Eye from '../icons/Eye';
import Chip from './Chip';

const SignupTable = ({
  
  item
  
}: any) => {
  return (
    <>
    <tr className="h-16 bg-[var(--color-Background-bg-secondary)] border-b border-[var(--color-Border-border-primary)] ">

      {/* No + Checkbox */}
      <td className="px-3 ">
        <div className="flex items-center gap-3">
          <Checkbox />
          <h1 className="text-base font-medium text-[var(--color-Text-primary)] line-clamp-1 ">
          {item.Title}
        </h1>
       </div>
      </td>

      {/* Desc */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.Count}
        </span>
      </td>

        <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.ViewTime}
        </span>
      </td>

      {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.Department}
        </span>
      </td>

        {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.Percentage}
        </span>
      </td>

        {/* Size */}
      <td className="px-3">
        
        <Chip bgColor={item.Status.bgColor} borderColor={item.Status.borderColor} label={item.Status.label}  textColor={`text-[${item.Status.textColor}]`} />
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

export default SignupTable