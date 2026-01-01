import Checkbox from '@/components/ui/Checbox'
import DashTable from '@/components/ui/DashTable'
import DATA from '@/components/tabs/results/DATA.json'
import React from 'react'

const ResultTable = () => {
  return (
    <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[1024px]">
            <thead className="bg-[var(--color-Background-bg-primary)]">
              <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
                <th className="px-3 w-[200px]">
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <span>Name</span>
                  </div>
                </th>
        
                <th className="px-3 ">Total Score</th>
                <th className="px-3 ">Score Reasoning</th>
                <th className="px-3 ">Time</th>
                <th className="px-3 ">Score Analysis</th>
                <th className="px-3 ">Start Date</th>
                <th className="px-3">Score Generic</th>
                <th className="px-3 " >Action</th>
              </tr>
            </thead>
        
            <tbody>
              {DATA.map((item) => (
               <DashTable
                 key={item.Time}
                  item={item}
               />
              ))}
            </tbody>
          </table>
        </div>
  )
}

export default ResultTable
