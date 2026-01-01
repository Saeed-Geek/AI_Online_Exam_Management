import Arrowleft from '@/components/icons/Arrowleft'
import Button from '@/components/ui/Button'
import React from 'react'


import { Square } from 'lucide-react'
import Squarepattern from '@/components/icons/Squarepattern'
import Bgpattern from '@/components/icons/Bgpattern'
import InputField from '@/components/ui/InputField'
import Smallbutton from '@/components/ui/Smallbutton'
import Search from '@/components/icons/Search'
import Documentpin from '@/components/icons/Documentpin'
import { courseAction, RootState } from '@/components/store'
import { useDispatch, useSelector } from 'react-redux'
import dynamic from 'next/dynamic'
const Illustration = dynamic(() => import('@/components/icons/illustration'),{ssr:false});
const Illustration_Course_Dark = dynamic(() => import('@/components/icons/Illustration_Course_Dark'),{ssr:false});
const Course_chapter = () => {
    const theme = useSelector((state:RootState) => state.theme.mode);

    const dispatch = useDispatch();
  return (
    <div className="main">
        <div className='bottom p-6  flex flex-col md:flex-row gap-6 min-h-screen'>
        <h1 className="large-bold  text-[var(--color-Text-primary)] mb-4 md:hidden flex items-center gap-3"><Arrowleft />Course Chapter</h1>
        <div className="border flex-1 border-[var(--color-Border-border-primary)] rounded-lg overflow-hidden">
            <div className="p-4">
                <h1 className='button-button text-[var(--color-Text-primary)]' >Add New Chapter </h1>
            </div>
            <ul className=" px-4 py-6">
                <li><Button variant='primary' label='Add New Chapter' className='!mt-0' /></li>
            </ul>
        </div>
        <div className="box flex-2 border border-[var(--color-Border-border-primary)] bg-[var(--color-Background-bg-secondary)] rounded-lg flex flex-col gap-[40px] overflow-hidden">
            <div className="p-4 bg-[var(--color-Background-bg-primary)]">
                <h1 className='button-button text-[var(--color-Text-primary)] ' >Edit Box </h1>
            </div>
                <div className=" flex flex-col gap-4 px-[21px] mb-[117px] text-center  ">
                    <div className="h-[272px] w-[279px] relative mx-auto">
                <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-20  ">
                                {theme === 'dark' ? <Illustration_Course_Dark /> : <Illustration />}
                            </div>   
                <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10 " style={{ width: "253px", height: "272px" }}>
                            <Squarepattern color='var(--color-Background-bg-secondary)' b='var(--color-Border-border-primary)' strength={1} size={40}/>
                </div>
            </div>
                <p className='x-small-regular text-[var(--color-Text-secondary)]'>Please add chapters first in the upper left corner</p>
                </div>
         
        </div>
          <div className="box border border-[var(--color-Border-border-primary)] bg-[var(--color-Background-bg-secondary)] rounded-lg flex flex-col gap-4 overflow-hidden">
            <div className="p-4 bg-[var(--color-Background-bg-primary)]">
                <h1 className='button-button text-[var(--color-Text-primary)] ' >Resource Management </h1>
            </div>
                <form className=" flex flex-col gap-6 px-[16px] mb-[129px]  ">
                    <div className="grid grid-cols-[248px_36px]  gap-3">
                        <InputField placeholder='All Courseware' className='placeholder:text-sm placeholder:text-[var(--color-Text-secondary)] !shadow-none' />
                        <Smallbutton icon={<Search />} variant='secondary' className='h-full w-full' />
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <Smallbutton variant='secondary' icon={<Documentpin />} />
                            <p className='x-small-regular text-[var(--color-Text-secondary)]' >1- how-to-create-a-course.pdf</p>
                        </div>
                         <div className="flex items-center gap-3">
                            <Smallbutton variant='secondary' icon={<Documentpin />} />
                            <p className='x-small-regular text-[var(--color-Text-secondary)]' >2-how-to-upload-download-courseware</p>
                        </div>
                         <div className="flex items-center gap-3">
                            <Smallbutton variant='secondary' icon={<Documentpin />} />
                            <p className='x-small-regular text-[var(--color-Text-secondary)]' >3-how-to-add-a-quizz-to-a-course.pdf</p>
                        </div>
                    </div>
                    <Button variant='primary' label='Upload Courseware' className='!mt-0'/>
                </form>
        </div>
      
    </div>
      <ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
                    <li className='md:w-[99px] '><Button variant='secondary' label='Cancel' className='!mt-0' onClick={()=>dispatch(courseAction.toggle({val:false}))}/></li>
                    <li className='md:w-[132px]'><Button variant='primary' label='Continue' className='!mt-0' /></li>
                </ul>
    </div>
  )
}

export default Course_chapter
