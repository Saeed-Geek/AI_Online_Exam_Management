import React, { useState } from 'react'
import BreakthoughNavbar from './BreakthoughNavbar';
import Basic_breakthrough from './Basic_breakthrough';
import Create_breakthrough from './Create_breakthrough';
import Breakthrough_finish from './Breakthrough_finish';
import FinishBreakthrough from './FinishBreakthrough';
import { useSelector } from 'react-redux';

const CreateBreakthroughPage = () => {
          // const [activeStep, setActiveStep] = useState(0);
    const activeStep = useSelector((state:any)=>state.course.activeStep);
  return (
    <main className='md:absolute md:top-0 md:left-0 w-full z-100 min-h-screen'>

      <BreakthoughNavbar  />

      <div className="bg-[var(--color-Background-bg-primary)] w-full relative">
        {activeStep === 0 && <Basic_breakthrough />}
        {activeStep === 1 && <Create_breakthrough />}
        {activeStep === 2 && <Breakthrough_finish   />}
        {activeStep === 3 && <FinishBreakthrough />}
      </div>

    </main>
  )
}

export default CreateBreakthroughPage