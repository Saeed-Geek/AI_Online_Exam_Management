'use client'
import Arrowdown from '@/components/icons/arrowdown'
import Arrowleft from '@/components/icons/Arrowleft'
import Calendarcourse from '@/components/icons/Calendarcourse'
import Shapestar from '@/components/icons/Shapestar'
import Squarepattern from '@/components/icons/Squarepattern'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Search_Input from '@/components/ui/Search'
import { Plus } from 'lucide-react'
import React, { useState } from 'react'
import Image from 'next/image'
import All_Exams from './All_Exams'
import Create_new_exam from './Create_new_exam'
import CreateExamPage from './CreateExamPage'
import { useSelector } from 'react-redux'
const Main = () => {
    const [showCreateExam, setShowCreateExam] = useState(false);
    const show = useSelector((state:any)=>state.course.show);
  return (
   <main>
      {!show ? ( <All_Exams setShowCreateExam={setShowCreateExam} /> ) : (<CreateExamPage setShowCreateExam={setShowCreateExam} />)}
   </main>
  )
}

export default Main