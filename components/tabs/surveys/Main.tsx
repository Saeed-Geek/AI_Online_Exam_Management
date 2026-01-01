
import Pagination from '@/components/ui/Pagination'

import React, { useRef, useState } from 'react'
import Add_Surveys from './Add_Surveys'
import Header from './Header/Header'


import TableSurvey from './TableSurvey'
import TableHeader from './TableHeader'
import { useSelector } from 'react-redux'
import Portal from '@/components/hooks/Portal'
const Main = () => {
  // const [showCreateExam,setShowCreateExam] = useState(false);
        const show = useSelector((state:any)=>state.course.show);
      const modalRef = useRef<any>(null);
  return (
    <>
    {show && <div className="absolute w-full z-100 bg-black/50 top-0 left-0">
              <div className=" relative">
                    <Add_Surveys  />
              </div>
            </div>}
    <div className="bg-[var(--color-Background-bg-secondary)] p-6">
       <Header  />
            <div className="overflow-x-auto   ">
                <div className="w-max min-w-full border border-[var(--color-Border-border-primary)] rounded-2xl bg-[var(--color-Background-bg-secondary)] overflow-hidden ">
                 <TableHeader />
              <TableSurvey />
              <Pagination />
                </div>
            </div>
      </div>
      </>
  )
}

export default Main
