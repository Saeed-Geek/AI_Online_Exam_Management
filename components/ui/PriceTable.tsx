'use client'

import Edit from '../icons/Edit';
import Eye from '../icons/Eye';
import React from 'react'
import Checkbox from './Checbox';
import Smallbutton from './Smallbutton';
import Button from './Button';
import Level from '../icons/Level';
import Chip from './Chip';

const PriceTable = ({
  item
}: any) => {
 console.log(item);
 
  
  return (
   <>
    <tr className="h-16 bg-[var(--color-Background-bg-secondary)] border-b border-[var(--color-Border-border-primary)] ">

      {/* No + Checkbox */}
      <td className="px-3">
        <div className="flex items-center gap-3">
          <Checkbox />
<div className="flex items-center justify-between ">
          <div className="l flex items-center gap-2">
            <div className="w-8 h-8">
          <img
            src={item.name.img}
            className="w-full h-full rounded-full"
          />
        </div>
        <div className="con hidden lg:block">
            <h1 className='medium-medium text-[var(--color-Text-primary)]'>{item.name.name} </h1>
          
          </div>
          </div>

        </div>        </div>
      </td>

      {/* Desc */}
      <td className="px-3 w-[163px]">
        <h1 className="text-base font-medium text-[var(--color-Text-primary)] line-clamp-1 ">
          {item.desc}
        </h1>
      </td>

    <td className="px-3">
       <Button label={item.level.value} leftIcon={<Level />} variant='secondary' className='!mt-0' />
      </td>

      {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.date}
        </span>
      </td>

      {/* Upload Time */}
      <td className="px-3">
        <Chip label={item.examStatus.label} bgColor={item.examStatus.bgColor} borderColor={item.examStatus.borderColor} className={`text-[${item.examStatus.textColor}]`}  />
      </td>

      {/* Category */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.category}
        </span>
      </td>
    
    <td className="px-3">
               <Chip label={item.status.label} bgColor={item.status.bgColor} borderColor={item.status.borderColor} textColor={item.status.textColor} className={`text-[${item.status.textColor}]`}  />

      </td>
      {/* Action buttons */}
      <td className="px-3">
        <div className="flex items-center gap-2">
         
          <Smallbutton variant="secondary" icon={<Edit />} />
          <Smallbutton variant="secondary" icon={<Eye />} />
        </div>
      </td>

    </tr>
   </>
  )
}

export default PriceTable
