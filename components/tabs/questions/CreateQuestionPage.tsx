import React, { useState } from 'react'
import All_questions from './All_questions';
import Add_questions from './Add_questions';
import { useSelector } from 'react-redux';
import { RootState } from '@/components/store';

const CreateQuestionPage = () => {
       const [showCreateExam, setShowCreateExam] = useState(false);
       const show =  useSelector((state:RootState)=>state.course.show);

  return (
     <main>
      {!show ? ( <All_questions  /> ) : (<Add_questions  />)}
   </main>
  )
}

export default CreateQuestionPage