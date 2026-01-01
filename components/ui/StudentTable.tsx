import React from 'react'
import Smallbutton from './Smallbutton';
import Delete from '../icons/Delete';
import Edit from '../icons/Edit';
import Eye from '../icons/Eye';
import Checkbox from './Checbox';
import BarProg from './BarProg';
import ScoreOutput from './ScoreOutput';
import Chip from './Chip';
export interface TableRowProps {
  No: string;
  Name:{img:string,name:string};
  Points: React.ReactNode;
  LogonTim: string;
  CreationDate: string;
  Department: string;
  Status:React.ReactNode;
  
  }
const StudentTable = ({
  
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
              {item.No}
            </h1>
           </div>
          </td>
    
          {/* Desc */}
          
            <td className="px-3">
            <div className="flex items-center justify-between ">
              <div className="l flex items-center gap-2">
                <div className="w-8 h-8">
              <img
                src={item.Name.image}
                className="w-full h-full rounded-full"
              />
            </div>
            <div className="con hidden lg:block">
                <h1 className='medium-medium text-[var(--color-Text-primary)]'>{item.Name.fullName} </h1>
              
              </div>
              </div>
    
            </div>
          </td>
    
        <td className="px-3">
           <ScoreOutput label={item.Points.scoreText} leftIcon={<BarProg value={item.Points.progress.value} />} variant={item.Points.variant} className={item.Points.className} />
          </td>
    
          {/* Size */}
          <td className="px-3">
            <span className="text-base font-medium text-[var(--color-Text-primary)]">
              {item.LogonTime}
            </span>
          </td>
    
            {/* Size */}
          <td className="px-3">
            <span className="text-base font-medium text-[var(--color-Text-primary)]">
              {item.CreationDate}
            </span>
          </td>
    
            {/* Size */}
          <td className="px-3 w-[198px]">
            <span className="text-base font-medium text-[var(--color-Text-primary)] line-clamp-1">
              {item.Department}
            </span>
          </td>
    
             <td className="px-3">
            <Chip bgColor={item.Status.bgColor} label={item.Status.label}  className={item.Status.className} textColor={`text-[${item.Status.textColor}]`} />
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

export default StudentTable
