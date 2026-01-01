import Checkbox from '@/components/ui/Checbox'
import QuestionTable from '@/components/ui/QuestionTable'
import React from 'react'
import QDATA from '@/components/tabs/questions/QDATA.json'

const QTable = () => {
  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full min-w-[1024px]">
        <thead className="bg-[var(--color-Background-bg-primary)]">
          <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
            <th className="px-3 w-[302px]">
              <div className="flex items-center gap-2">
                <Checkbox />
                <span>Title</span>
              </div>
            </th>
    
            <th className="px-3 ">Tags</th>
            <th className="px-3 ">Author</th>
            <th className="px-3 ">Category</th>
            <th className="px-3 ">Question Type</th>
            <th className="px-3">Error rate</th>
            <th className="px-3 " >Action</th>
          </tr>
        </thead>
    
        <tbody>
          {QDATA.map((item) => (
           <QuestionTable
             key={item.Author}
             item={item}
           />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default QTable