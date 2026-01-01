import Arrowdown from '@/components/icons/arrowdown'
import Documentstroke from '@/components/icons/Documentstroke'
import DocumentStrokeTwo from '@/components/icons/DocumentStrokeTwo'
import LayersGreen from '@/components/icons/LayersGreen'
import Plus from '@/components/icons/Plus'
import Tagstroke from '@/components/icons/Tagstroke'
import UploadIcon from '@/components/icons/UploadIcon'
import WalletIcon from '@/components/icons/WalletIcon'
import BarProg from '@/components/ui/BarProg'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import Chip from '@/components/ui/Chip'
import Pagination from '@/components/ui/Pagination'
import ProgressBars from '@/components/ui/ProgressBars'
import QuestionTable from '@/components/ui/QuestionTable'
import ScoreOutput from '@/components/ui/ScoreOutput'
import Search_Input from '@/components/ui/Search'
import Signupform from '@/components/ui/Signupform'
import StudentTable from '@/components/ui/StudentTable'
import React, { useState } from 'react'
import Add_Student from './Add_Student'
import SDATA from '@/components/tabs/students/SDATA.json';
import STUDTable from './Table/STUDTable'
import STUDHeader from './Header/STUDHeader'
import Table from './Table/Table'
import STHeader from './Table/STHeader'
import { useDispatch, useSelector } from 'react-redux'
import SFHeader from './Header/SFHeader'
import { RootState } from '@/components/store'
const Main = () => {
  const show = useSelector((state:RootState)=>state.course.show)
    const dispatch = useDispatch();
  return (
    <>
    {show && <div className="absolute h-full w-full z-100 bg-black/50 top-0 left-0">
      <div className="h-full w-full relative">
            <Add_Student  />
      </div>
    </div>}
    <div className="bg-[var(--color-Background-bg-secondary)] p-6">
          <SFHeader  />
           <Table />
      </div>
    </>
  )
}

export default Main
