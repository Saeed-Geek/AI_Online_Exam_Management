import Arrowdown from '@/components/icons/arrowdown'
import Documentstroke from '@/components/icons/Documentstroke'
import DocumentStrokeTwo from '@/components/icons/DocumentStrokeTwo'
import Level from '@/components/icons/Level'
import Tagstroke from '@/components/icons/Tagstroke'
import UploadIcon from '@/components/icons/UploadIcon'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import Chip from '@/components/ui/Chip'
import Pagination from '@/components/ui/Pagination'
import PriceTable from '@/components/ui/PriceTable'
import ProgressBars from '@/components/ui/ProgressBars'
import QuestionTable from '@/components/ui/QuestionTable'
import Search_Input from '@/components/ui/Search'
import QDATA from '@/components/tabs/questions/QDATA.json'
import { Plus } from 'lucide-react'
import React from 'react'
import QHeader from './Header/QHeader'
import TableHeader from './Table/TableHeader'
import QTable from './Table/QTable'
import Table from './Table/Table'

const All_questions = () => {

  return (
    <>
    <div className="bg-[var(--color-Background-bg-secondary)] p-6">
          <QHeader />
           <Table />
      </div>
    </>
  )
}

export default All_questions
