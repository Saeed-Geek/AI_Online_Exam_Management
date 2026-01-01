import SignupTable from '@/components/ui/SignupTable'
import React from 'react'
import SFDATA from '@/components/tabs/students/SFDATA.json'
import Checkbox from '@/components/ui/Checbox'
const SFTableDown = () => {
  return (
     <div className="overflow-x-auto w-full">
         <table className="w-full min-w-[1024px]">
           <thead className="bg-[var(--color-Background-bg-primary)]">
             <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
               <th className="px-3 ">
                 <div className="flex items-center gap-2">
                   <Checkbox />
                   <span>Title Name</span>
                 </div>
               </th>
       
               <th className="px-3 ">Number of signup</th>
               <th className="px-3 ">Valid Time</th>
               <th className="px-3 ">Department</th>
               <th className="px-3 ">Number of people</th>
              
               <th className="px-3 " >Status</th>
               <th className="px-3 " >Action</th>
   
             </tr>
           </thead>
       
           <tbody>
             {SFDATA.map((item) => (
              <SignupTable
                key={item.ViewTime}
                 item={item}
                 
              
              />
             ))}
           </tbody>
         </table>
       </div>
  )
}

export default SFTableDown
