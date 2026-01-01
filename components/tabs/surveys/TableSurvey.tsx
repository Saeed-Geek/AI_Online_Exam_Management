import Checkbox from '@/components/ui/Checbox'
import DynamicSurveyTable from '@/components/ui/DynamicSurveyTable'
import React, { memo } from 'react'
import DATA from './DATA.json';
const TableSurvey = () => {
  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full min-w-[1024px]">
        <thead className="bg-[var(--color-Background-bg-primary)]">
          <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
            <th className="px-3 ">
              <div className="flex items-center gap-2">
                <Checkbox />
                <span>Title</span>
              </div>
            </th>
    
            <th className="px-3 ">Grouping</th>
            <th className="px-3 ">Status</th>
            <th className="px-3 ">Subscribe</th>
            <th className="px-3 ">Viewed</th>
            <th className="px-3">Creation Date</th>
            <th className="px-3">Owner</th>
            <th className="px-3 " >Action</th>
          </tr>
        </thead>
    
        <tbody>
          {DATA.map((item) => (
            <DynamicSurveyTable key={item.Title} item={item} />
        
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default memo(TableSurvey)