import React from 'react'
import STUDHeader from '../Header/STUDHeader'
import STUDTable from './STUDTable'
import Pagination from '@/components/ui/Pagination'

const Table = () => {
  return (
    <div className="overflow-x-auto    ">
                <div className="w-max min-w-full border border-[var(--color-Border-border-primary)] rounded-2xl bg-[var(--color-Background-bg-secondary)] overflow-hidden ">
               <STUDHeader />
      <STUDTable />
      <Pagination />
                </div>
            </div>
  )
}

export default Table
