import Arrowdown from '@/components/icons/arrowdown'
import Level from '@/components/icons/Level'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import Chip from '@/components/ui/Chip'
import Pagination from '@/components/ui/Pagination'
import PriceTab from '@/components/tabs/exams/Price/Table/PriceTable'
import Search_Input from '@/components/ui/Search'
import TableRow from '@/components/ui/TableRow'
import  Upload from '@/components/icons/Upload'
import React from 'react'
import  UploadIcon  from '@/components/icons/UploadIcon'
import Plus from '@/components/icons/Plus'
import Header from './Header/Header'
import TableHeader from './Price/Table/TableHeader'

import PRICEDATA from '@/components/tabs/exams/Price/PRICEDATA.json'
const Price_quiz = () => {

  return (
    <>
    <div className="bg-[var(--color-Background-bg-secondary)]">
                  <main className="min-w-0 flex-1 p-6 ">
                  <Header  />
                  </main>
            <div className="overflow-x-auto px-6 min-h-screen   ">
                <div className="w-max min-w-full border border-[var(--color-Border-border-primary)] rounded-2xl bg-[var(--color-Background-bg-secondary)] overflow-hidden ">
                <TableHeader/>
                <PriceTab />
                <Pagination />
                </div>
            </div>
      </div>
    </>
  )
}

export default Price_quiz
