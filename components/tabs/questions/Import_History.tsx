import Arrowdown from '@/components/icons/arrowdown'
import Documentstroke from '@/components/icons/Documentstroke'
import DocumentStrokeTwo from '@/components/icons/DocumentStrokeTwo'
import Tagstroke from '@/components/icons/Tagstroke'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import Pagination from '@/components/ui/Pagination'
import QuestionTable from '@/components/ui/QuestionTable'
import Search_Input from '@/components/ui/Search'
import  UploadIcon  from '@/components/icons/UploadIcon'
import React from 'react'
import ProgressBars from '@/components/ui/ProgressBars'
import CardImpact from '@/components/ui/CardImpact'
import Receipt_bill from '@/components/ui/Receipt_bill'
import DocumentFill from '@/components/icons/DocumentFill'
import GridFill from '@/components/icons/GridFill'
import Chip from '@/components/ui/Chip'
import ImpactTable from '@/components/ui/ImpactTable'
import IHHeader from './Header/IHHeader'
import IHDATA from '@/components/tabs/questions/IHDATA.json'
const Import_History = () => {
    
  return (
    <div className="bg-[var(--color-Background-bg-secondary)] p-6">
        <IHHeader />
            <div className="overflow-x-auto    ">
                <div className="w-max min-w-full border border-[var(--color-Border-border-primary)] rounded-2xl bg-[var(--color-Background-bg-secondary)] overflow-hidden ">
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
    
            <th className="px-3 ">Import Time</th>
            <th className="px-3 ">Author</th>
            <th className="px-3 ">Import date</th>
            <th className="px-3 ">Imported</th>
            <th className="px-3 " >Action</th>
          </tr>
        </thead>
    
        <tbody>
          {IHDATA.map((item) => (
           <ImpactTable
             key={item.ImportTime}
             item={item}
           />
          ))}
        </tbody>
      </table>
    </div>
      <Pagination />
                </div>
            </div>
      </div>
  )
}

export default Import_History