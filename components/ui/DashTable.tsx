import React, { memo } from 'react'
import Checkbox from './Checbox';
import Smallbutton from './Smallbutton';
import  Delete from '../icons/Delete';
import  Edit from '../icons/Edit';
import  Eye from '../icons/Eye';
import { time } from 'console';
import Chip from './Chip';
import ScoreOutput from './ScoreOutput';
import ProgressBars from './ProgressBars';
import BarProg from './BarProg';

const DashTable = ({
  item
}: any) => {
  console.log(item)
  return (
    
    
    <tr className="h-16 bg-[var(--color-Background-bg-secondary)] border-b border-[var(--color-Border-border-primary)]">
    
          {/* No + Checkbox */}
              <td className="px-3">
                <div className="flex items-center gap-3">
                          <Checkbox />
                           <div className="flex items-center justify-between ">
              <div className="l flex items-center gap-2">
                <div className="w-8 h-8">
              <img
                src={item?.sun?.img}
                className="w-full h-full rounded-full"
              />
            </div>
            <div className="con ">
                <h1 className='medium-medium text-[var(--color-Text-primary)]'>{item?.sun?.name} </h1>
              
              </div>
              </div>
    
            </div>
          </div>
           
          </td>
    
          {/* File Name */}
          <td className="px-3">
            <Chip label={item?.total?.label} bgColor={item?.total?.bgColor} className={`text-[${item?.total?.textColor}]`} />
          </td>
    
        <td className="px-3">
           <ul>
            <li>
              <ScoreOutput label={item?.score?.label} leftIcon={<BarProg value={item?.score?.progressValue} />} variant={item?.score?.variant} className={item?.className} />
            </li>
           </ul>
          </td>
    
          {/* Size */}
          <td className="px-3">
            <span className="text-base font-medium text-[var(--color-Text-primary)]">
              {item?.Time}
            </span>
          </td>
    
          {/* Upload Time */}
          <td className="px-3">
            <ProgressBars level={item?.analysis?.level} />
          </td>
    
          {/* Category */}
          <td className="px-3">
            <span className="text-base font-medium text-[var(--color-Text-primary)]">
              {item?.startDate}
            </span>
          </td>
          
          <td className="px-3">
            <Chip label={item?.generic?.label} bgColor={item?.generic?.bgColor} textColor={`text-[${item?.generic?.textColor}]`} borderColor={item?.generic?.borderColor} className={item?.generic?.className} />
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
  )
}

export default memo(DashTable)
