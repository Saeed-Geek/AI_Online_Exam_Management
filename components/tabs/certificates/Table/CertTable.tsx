import Checkbox from '@/components/ui/Checbox'
import Examrow from '@/components/ui/Examrow'
import DATA from '@/components/tabs/certificates/DATA.json';
import React, { memo } from 'react'

const CertTable = () => {
  return (
    <div className="overflow-x-auto w-full">
     <table className="w-full min-w-[1024px]">
       <thead className="bg-[var(--color-Background-bg-primary)]">
         <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
           <th className="px-3">
             <div className="flex items-center gap-2">
               <Checkbox />
               <span>Certificate Number</span>
             </div>
           </th>
   
           <th className="px-3">Student Name</th>
           <th className="px-3">Certificate Name</th>
           <th className="px-3">Certificate Type</th>
           <th className="px-3">Student Email</th>
           <th className="px-3">Issue date</th>
           <th className="px-3">Action</th>
         </tr>
       </thead>
   
       <tbody>
         {DATA.map((item) => (
           <Examrow
            item={item}
            key={item.no}
           />
         ))}
       </tbody>
     </table>
   </div>
  )
}

export default CertTable