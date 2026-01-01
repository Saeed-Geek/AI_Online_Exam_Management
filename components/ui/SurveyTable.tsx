
import React from 'react'
import Checkbox from './Checbox'
import Smallbutton from './Smallbutton'
import Edit from '@/components/icons/Edit'
import Eye from '../icons/Eye'
import Delete from '../icons/Delete'
export interface TableRowProps {
  Title: string;
  Tags:React.ReactNode;
  Status: React.ReactNode;
  Subsribe: number;
  Viewed: number;
  Creation: string;
  Owner:{img:string,name:string}
  
  }

  
const SurveyTable = ({
  
  Title,
  Tags,
  Status,
  Subsribe,
  Viewed,
  Creation,
  Owner,
}: TableRowProps) => {
  return (
     <>
    <tr className="h-16 bg-[var(--color-Background-bg-secondary)] border-b border-[var(--color-Border-border-primary)] ">

      {/* No + Checkbox */}
      <td className="px-3 ">
        <div className="flex items-center gap-3">
          <Checkbox />
          <h1 className="text-base font-medium text-[var(--color-Text-primary)] line-clamp-1 ">
          {Title}
        </h1>
       </div>
      </td>

      {/* Desc */}
      <td className="px-3 w-[200px]">
        <ul>
          <li>{Tags}</li>
        </ul>
      </td>

    <td className="px-3">
        {Status}
      </td>

      {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {Subsribe}
        </span>
      </td>

        {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {Viewed}
        </span>
      </td>

        {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {Creation}
        </span>
      </td>

        <td className="px-3">
        <div className="flex items-center justify-between ">
          <div className="l flex items-center gap-2">
            <div className="w-8 h-8">
          <img
            src={Owner.img}
            className="w-full h-full rounded-full"
          />
        </div>
        <div className="con hidden lg:block">
            <h1 className='medium-medium text-[var(--color-Text-primary)]'>{Owner.name} </h1>
          
          </div>
          </div>

        </div>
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

export default SurveyTable
