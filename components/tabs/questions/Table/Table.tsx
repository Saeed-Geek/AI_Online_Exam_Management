import React from 'react'
import TableHeader from './TableHeader'
import QTable from './QTable'
import Pagination from '@/components/ui/Pagination'

const Table = () => {
  return (
     <div className="overflow-x-auto    ">
                <div className="w-max min-w-full border border-[var(--color-Border-border-primary)] rounded-2xl bg-[var(--color-Background-bg-secondary)] overflow-hidden ">
                 <TableHeader />
                <QTable />
                <Pagination />
                </div>
            </div>
  )
}

export default Table