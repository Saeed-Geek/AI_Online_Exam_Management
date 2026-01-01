import Arrowdown from '@/components/icons/arrowdown'
import Document from '@/components/icons/document'
import DocumentSt from '@/components/icons/DocumentSt'
import Documentstroke from '@/components/icons/Documentstroke'
import Filter from '@/components/icons/Filter'
import BarProg from '@/components/ui/BarProg'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import Chip from '@/components/ui/Chip'
import DashTable from '@/components/ui/DashTable'
import Pagination from '@/components/ui/Pagination'
import ProgressBars from '@/components/ui/ProgressBars'
import ScoreOutput from '@/components/ui/ScoreOutput'
import Search_Input from '@/components/ui/Search'
import DATA from '@/components/tabs/results/DATA.json'
import React from 'react'
import TableHeader from './Table/TableHeader'
import ResultTable from './Table/ResultTable'
import Table from './Table/Table'
import Header from './Header/Header'

const Main = () => {
  console.log(DATA);
  return (
    <div className='p-6 flex flex-col gap-6 bg-[var(--color-Background-bg-secondary)]'>
            <Header />
            <Table />
    </div>
  )
}

export default Main
