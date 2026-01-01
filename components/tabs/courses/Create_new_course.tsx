import Arrowdown from '@/components/icons/arrowdown'
import Arrowleft from '@/components/icons/Arrowleft'
import Calendarcourse from '@/components/icons/Calendarcourse'
import Shapestar from '@/components/icons/Shapestar'
import Squarepattern from '@/components/icons/Squarepattern'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import Search_Input from '@/components/ui/Search'
import Smallbutton from '@/components/ui/Smallbutton'
import { Plus, Upload } from 'lucide-react'
import React from 'react'
import Image from 'next/image'
import MessageField from '@/components/ui/MessageField'
const Create_new_course = () => {
  return (
   <div className="bottom p-6 flex flex-col gap-6 min-h-screen md:w-[790px] md:mx-auto ">
               <h1 className="large-bold text-[var(--color-Text-primary)] mb-4 md:hidden flex items-center gap-3"><Arrowleft />Create New Courses</h1>
              <div className="flex flex-col gap-6 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] p-4 rounded-2xl">
                 <ul className=" rounded-2xl  flex flex-col  gap-4">
                   <li><InputField label='Course Title' placeholder='Please enter a title within 200 words' className='placeholder:text-base placeholder:text-[--color-Text-secondary]' /></li>
                   <ul className='flex flex-col md:flex-row md:items-end md:justify-between gap-4'>
                      <li className='flex-1'><InputField label='Course Category' placeholder='Default category' className=' placeholder:font-normal placeholder:text-base placeholder:text-[var(--color-Text-secondary)] placeholder:leading-5 placeholder:line-clamp-1' /></li>
                      <li><Button  variant='secondary' label='Select category' className='border border-[var(--color-Border-border-pink)] !text-[#9971f0] !mt-0 !p-3 !py-2' /></li>

                   </ul>
               </ul>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-6">
                <h1 className='inline-flex items-center gap-0.5 text-sm font-medium  leading-4 ' >Change  Cover</h1>
                <div className="border border-[var(--color-Border-border-focused)] border-dashed bg-[var(--color-Background-bg-primary)] rounded-2xl flex flex-col items-center justify-center gap-6 px-[24px] py-[30px] ">
                    <Image src="/images/img_upload.png" alt="cover"  width={60} height={49}/>
                  <div className="flex flex-col items-center gap-3 text-center">
                                      <p className='medium-medium text-[var(--color-Text-primary)]'>Click or Drop your picture here, or <span className='text-[var(--color-Border-border-pink)]'>Browse</span></p>
                  <p className='small-regular text-[var(--color-Text-secondary)]'>Recommended image size: 1080 x 780 pixels Accepted image formats: JPG, PNG.</p>
                  </div>               
                </div>
              </div>
              <MessageField label='Course Description' placeholder='Click for more info' maxLength={250} className='h-[171px]' />
            </div>
              </div>
           </div>
  )
}

export default Create_new_course
