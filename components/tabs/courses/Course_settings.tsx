import Arrowleft from '@/components/icons/Arrowleft'
import Bgpattern from '@/components/icons/Bgpattern'
import Documentpin from '@/components/icons/Documentpin'
import Illustration from '@/components/icons/illustration'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import Chip from '@/components/ui/Chip'
import InputField from '@/components/ui/InputField'
import Radio from '@/components/ui/Radio'
import Radiobullet from '@/components/ui/RadioBullet'
import SelectField from '@/components/ui/SelectField'
import Smallbutton from '@/components/ui/Smallbutton'
import Switch from '@/components/ui/Switch'
import { Search } from 'lucide-react'
import React from 'react'

const Course_settings = () => {
  return (
     <div className="main">
        <div className='bottom p-6  flex flex-col gap-6 min-h-screen md:w-[790px] md:mx-auto'>
        <h1 className="large-bold  text-[var(--color-Text-primary)]  md:hidden flex items-center gap-3"><Arrowleft />Course Settings</h1>
        <div className="border border-[var(--color-Border-border-primary)] bg-[var(--color-Background-bg-secondary)] rounded-lg overflow-hidden p-6">
            <div className="flex flex-col gap-6">
                <InputField label='Course Tags' placeholder='After entering, press enter to add tags' className='placeholder:text-base placeholder:text-[var(--color-Text-secondary)]' />
                <div className="flex flex-col gap-3">
                    <h1 className='medium-medium text-[var(--color-Text-primary)]'>Learning Permissions</h1>
                    <p className='flex gap-2 items-center' ><Radio />Only for designated groups</p>
                </div>
                <div className="self-stretch h-24 p-3 bg-[var(--color-Background-bg-secondary)] rounded-lg outline outline-1 outline-offset-[-1px] outline-[var(--color-Border-border-primary)] flex items-start gap-2 overflow-hidden">
                    <Chip label="All group X" bgColor='' textColor='text-[var(--color-Text-primary)]' borderColor='border-[var(--color-Border-border-primary)]' className='!py-2 !px-3' />
                </div>
                <div className="flex flex-col gap-3">
                    <h1 className='medium-medium' >Weighted Guide</h1>
                        <p className='flex items-center  gap-3 small-regular text-[#E38635]'><Switch/><span className='text-underline'>Sorry this feature needs to be upgraded. <span className='underline'>Contact US</span></span></p>
                </div>
                <div className="flex flex-col gap-3">
                    <h1 className='medium-medium'>Course Difficulty Level</h1>
                    <ul className='flex flex-col gap-3'>
                        <li className='flex items-center gap-2 text-[var(--color-Text-secondary)] small-regular'><Radio />Beginner</li>
                        <li className='flex items-center gap-2 text-[var(--color-Text-secondary)] small-regular'><Radio />Intermediate</li>
                        <li className='flex items-center gap-2 text-[var(--color-Text-secondary)] small-regular'><Radio />Advanced</li>
                    </ul>
                </div>
                <div className="flex flex-col gap-4">
                    <SelectField label='Effective Page Turning Time' value='0 Sec' options={["0 Sec", "1 Sec", "2 Sec", "3 Sec", "4 Sec"]}
 />
                          <SelectField label='Course Credit Settings' value='0 Score' options={["0 Score", "1 Score", "2 Score", "3 Score"]}
 />
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-3">
                        <h1 className='medium-medium text-[var(--color-Text-primary)]'>Limit Learning Order</h1>
                        <p className='flex items-center justify-start gap-2 small-regular text-[#E38635]'><Switch/><span className='text-underline'>Sorry this feature needs to be upgraded. <span className='underline'>Contact US</span></span></p>
                    </div>
                      <div className="flex flex-col gap-3">
                        <h1 className='medium-medium text-[var(--color-Text-primary)]'>Limit the Order of Practice</h1>
                        <p className='flex items-center justify-start gap-2 small-regular text-[#E38635]'><Switch/><span className='text-underline'>Sorry this feature needs to be upgraded. <span className='underline'>Contact US</span></span></p>
                    </div>
                      <div className="flex flex-col gap-3">
                        <h1 className='medium-medium text-[var(--color-Text-primary)]'>Limit the Order of Practice</h1>
                        <p className='flex items-center justify-start gap-2 small-regular text-[#E38635]'><Switch/><span className='text-underline'>Sorry this feature needs to be upgraded. <span className='underline'>Contact US</span></span></p>
                    </div>
                      <div className="flex flex-col gap-3">
                        <h1 className='medium-medium text-[var(--color-Text-primary)]'>Allow Practicing Many Times</h1>
                        <p className='flex items-center justify-start gap-2 small-regular text-[#E38635]'><Switch/><span className='text-underline'>Sorry this feature needs to be upgraded. <span className='underline'>Contact US</span></span></p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h1 className='medium-medium text-[var(--color-Text-primary)]'>Allow Dragging Video Progress Bar</h1>
                        <Switch/>
                    </div>
                      <div className="flex flex-col gap-3">
                        <h1 className='medium-medium text-[var(--color-Text-primary)]'>Make the Course Public</h1>
                        <p className='flex items-center justify-start gap-2 small-regular text-[#E38635]'><Switch/><span className='text-underline'>Sorry this feature needs to be upgraded. <span className='underline'>Contact US</span></span></p>

                    </div>
                    <div className="flex flex-col gap-3">
                        <h1 className='medium-medium text-[var(--color-Text-primary)]'>Turn on the Watermark</h1>
                        <p className='flex items-center justify-start gap-2 small-regular text-[#E38635]'><Switch/><span className='text-underline'>Sorry this feature needs to be upgraded. <span className='underline'>Contact US</span></span></p>

                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="">
                    <h1 className='medium-medium text-[var(--color-Text-primary)]'>Open Marquee for Video</h1>
                    <p className='flex items-center gap-2'><Checkbox />Appear Every</p>
                    </div>
                    <SelectField label='Effective Page Turning Time' value='10 Seconds' options={["10 Seconds", "10 Seconds","10 Seconds","10 Seconds","10 Seconds"]}  />
                </div>
                    <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-3">
                    <h1 className='medium-medium text-[var(--color-Text-primary)]'>Anti-Cheating Setting</h1>
                    <p className='flex items-center gap-2'><Checkbox />Switching Screen Warning</p>
                    </div>
                    <SelectField  value='5 Minutes after leaving, a reminder pops up' options={["10 Seconds", "10 Seconds","10 Seconds","10 Seconds","10 Seconds"]}  />
                </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-3">
                    <h1 className='medium-medium text-[var(--color-Text-primary)]'>Course Validity Period</h1>
                    <p className='flex items-center gap-2'><Radio />Permanent</p>
                    </div>
                </div>
                <ul className="flex flex-col md:flex-row md:items-center gap-3">
                    <li><p className='flex items-center gap-2'><Radiobullet />Fixed Date</p></li>
                    <li><Button variant='secondary'  label='2025-01-22 13:25' className='!mt-0' /></li>
                    <li><p className='text-[var(--color-Text-secondary)]'>To</p></li>
                    <li><Button variant='secondary' label='2025-02-22 13:25'  className='!mt-0'/></li>
                </ul>
            </div>

        </div>

          
      
    </div>
      <ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
                    <li className='md:w-[99px] '><Button variant='secondary' label='Preview' className='!mt-0'/></li>
                    <li className='md:w-[132px]'><Button variant='primary' label='Finish' className='!mt-0' /></li>
                </ul>
    </div>
  )
}

export default Course_settings
