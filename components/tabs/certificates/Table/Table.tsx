import React from 'react'
import TableHeader from './TableHeader'
import Pagination from '@/components/ui/Pagination'
import CertTable from './CertTable'
import {memo} from 'react'
const Table = () => {
  return (
       <div  className="overflow-x-auto    ">
               <div className="w-max min-w-full border border-[var(--color-Border-border-primary)] rounded-2xl bg-[var(--color-Background-bg-secondary)] overflow-hidden ">
                <TableHeader />
                <CertTable />
                <Pagination />
               </div>
           </div>
  )
}

export default memo(Table)