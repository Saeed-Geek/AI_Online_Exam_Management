import StudentTable from '@/components/ui/StudentTable'
import React from 'react'
import SDATA from '@/components/tabs/students/SDATA.json';
import Checkbox from '@/components/ui/Checbox';

const STUDTable = () => {
  return (
      <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[1024px]">
            <thead className="bg-[var(--color-Background-bg-primary)]">
              <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
                <th className="px-3 ">
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <span>No.</span>
                  </div>
                </th>
        
                <th className="px-3 ">Student name</th>
                <th className="px-3 ">Points</th>
                <th className="px-3 ">Logon Time</th>
                <th className="px-3 ">Creation Date</th>
                <th className="px-3">Department</th>
                <th className="px-3 " >Status</th>
                <th className="px-3 " >Action</th>
    
              </tr>
            </thead>
        
            <tbody>
              {SDATA.map((item) => (
               <StudentTable
                 key={item.No}
                 item={item}
               />
              ))}
            </tbody>
          </table>
        </div>
  )
}

export default STUDTable