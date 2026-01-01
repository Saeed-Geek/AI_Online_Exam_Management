import React from 'react'
import PRICEDATA from '@/components/tabs/exams/Price/PRICEDATA.json'
import Checkbox from '@/components/ui/Checbox'
import PriceTable from '@/components/ui/PriceTable'
const PriceTab = () => {
    console.log(PRICEDATA);
    
  return (
      <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[1024px]">
            <thead className="bg-[var(--color-Background-bg-primary)]">
              <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
                <th className="px-3 w-[232px]">
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <span>Name</span>
                  </div>
                </th>
        
                <th className="px-3 w-[163px]">Description</th>
                <th className="px-3 w-[142px]">Level</th>
                <th className="px-3 w-[130px]">Created Date</th>
                <th className="px-3 w-[131px]">Exam Status</th>
                <th className="px-3 w-[114px]">Category</th>
                   <th className="px-3 w-[118px]">Status</th>
                <th className="px-3 w-[98px]" >Action</th>
              </tr>
            </thead>
        
            <tbody>
              {PRICEDATA.map((item) => (

                <PriceTable
                    key={item.name.img}
                     item={item}         
    
                />
              ))}
            </tbody>
          </table>
        </div>
  )
}

export default PriceTab
