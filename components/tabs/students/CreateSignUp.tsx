import Left from '@/components/icons/Left';
import SmallCross from '@/components/icons/SmallCross';
import Smallbutton from '@/components/ui/Smallbutton';
import React, { useState } from 'react'
import SignUpNavbar from './SignUpNavbar';
import Signup_info from './Signup_info';
import Fill_Info from './Fill_Info';
import Settings from './Settings';
import Showurl from './Showurl';
import { useSelector } from 'react-redux';
import { RootState } from '@/components/store';

const CreateSignUp = () => {
    
  const activeStep = useSelector((state:RootState)=>state.course.activeStep)
 return (
      <main className='md:absolute md:top-0 md:left-0 h-full w-full z-100'>

      <SignUpNavbar   />

      <div className=" bg-[var(--color-Background-bg-primary)]">
        {activeStep === 0 && <Signup_info />}
        {activeStep === 1 && <Fill_Info />}
        {activeStep === 2 && <Settings />}
        {activeStep === 3 && <Showurl />}
      </div>

    </main>  
   );
}

export default CreateSignUp