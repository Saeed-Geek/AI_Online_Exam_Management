'use client'
import Arrowdown from '@/components/icons/arrowdown'
import Arrowleft from '@/components/icons/Arrowleft'
import Calendarcourse from '@/components/icons/Calendarcourse'
import Squarepattern from '@/components/icons/Squarepattern'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Search_Input from '@/components/ui/Search'
import { Plus } from 'lucide-react'
import React, { useEffect } from 'react'
import Image from 'next/image'
import TabButton from '@/components/ui/TabButton'
import Illustration from '@/components/icons/illustration'
import IllustrationsSmall from '@/components/icons/IllustrationsSmall'
import Examrow from '@/components/ui/Examrow'
import Examtable from '@/components/ui/Examtable'
import { courseAction } from '@/components/store'
import { useDispatch } from 'react-redux'
const Add_questions = () => {
    const dispatch = useDispatch();
  return (<main className='min-h-screen h-full'>
    <div className="p-6">
  {/* Title */}
  <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] mb-4 md:hidden">
    <Arrowleft /> All Exams
  </h1>
    <ul className='flex flex-col gap-4 md:flex-row'>
      <li className='flex-1'>
      <div className="pa bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden">
      <div className="  bg-[var(--color-Background-bg-secondary)] border-b-1 border-[var(--color-Border-border-primary)]  flex items-center ">
  <ul className="flex w-full justify-between md:justify-start items-center">

    <li><TabButton label='Pre-Selected' active={true} /></li>

<li>    <TabButton label='Random'  />
</li>
<li>    <TabButton label='Pre+Random'  />
</li>
  </ul>
</div>
<div className="p-6 flex flex-col gap-4 max-w-[253px] mx-auto">
    <div className="flex  items-center flex-col gap-4">
        <div className="h-[272px] w-[279px] relative">
            <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-20  ">
                            <Illustration />
                        </div>   
            <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10 " style={{ width: "253px", height: "272px" }}>
            <Squarepattern color='var(--color-Background-bg-secondary)' b='var(--color-Border-border-primary)' strength={1} size={40}/>
            </div>
        </div>
    </div>
  <div className="flex flex-col gap-4">
    <h1 className='large-regular text-[var(--color-Text-primary)]'>Click to Add Questions</h1>
    <Button label='Add Questions' variant='primary' leftIcon={<Plus />} className='!mt-0' />
  </div>
</div>
</div>

      </li>
      <li className='max-w-[402px]'>
        <div className="p-6 bg-[var(--color-Background-bg-secondary)] rounded-2xl flex flex-col gap-6 border border-[var(--color-Border-border-primary)]">
    <h1 className='medium-regular text-[var(--color-Text-secondary)]'>Exam Title</h1>
    <div className="flex flex-col gap-4">
        <h1 className='medium-medium text-[var(--color-Text-primary)]'>(Years Change Exam)</h1>
        <Button label='The Test Time' variant='secondary' className='border-none !bg-[var(--color-Background-bg-primary)] !mt-0' />
        <ul>
            <li><h1 className='medium-regular text-[var(--color-Text-primary)]'><span className='text-orange-600'>30 </span>min</h1></li>
          
        </ul>
    </div>
    <Examtable   headers={["Scores", "Questions", "Parts"]}
  row={["0", "0", "0"]}
    
   />
   <div className="flex flex-col gap-4">
    <Button label='Save and Next' variant='primary'  />
    <Button  label='Use Default setting and finish' variant='secondary' className=' !mt-0'  />
   </div>
</div>
      </li>
    </ul>



   

</div>

 <ul className="bg-[var(--color-Background-bg-secondary)] p-6 flex flex-col gap-3 md:flex-row md:justify-end gap-3">
                    <li className='md:w-[99px] h-[36px]' ><Button variant='secondary' label='Cancel' className='!mt-0' onClick={()=>dispatch(courseAction.toggle({val:false}))} /></li>
                    <li className='md:w-[132px] h-[36px]'><Button variant='primary' label='Continue' className='!mt-0' onClick={()=>dispatch(courseAction.increment())} /></li>
                </ul>
</main>
  )
}

export default Add_questions