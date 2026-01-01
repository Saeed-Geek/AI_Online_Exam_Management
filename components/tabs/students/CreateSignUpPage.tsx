import React, { useState } from 'react'
import SignUp_Forms from './SignUp_Forms';
import CreateSignUp from './CreateSignUp';
import { useSelector } from 'react-redux';
import { RootState } from '@/components/store';

const CreateSignUpPage = () => {
       const show = useSelector((state:RootState)=>state.course.show);

  return (
   <main>
      {!show ? ( <SignUp_Forms /> ) : (<CreateSignUp  />)}
   </main>
  )
}

export default CreateSignUpPage