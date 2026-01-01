'use client'
import Arrowleft from '@/components/icons/Arrowleft'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import InputField from '@/components/ui/InputField'
import MessageAdjust from '@/components/ui/MessageAdjust'
import Radio from '@/components/ui/Radio'
import React from 'react'

const Settings = () => {
  return (
  <main>
          <div className="p-6 flex flex-col gap-6   ">
   
      <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] pb-4 md:hidden">
        <Arrowleft /> Signup Settings
      </h1>
    
        <div className="pa bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden p-4 gap-6 flex flex-col md:w-[803px] md:mx-auto">
          <div className="flex flex-col gap-4">
            <div className="">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Signup Setting</h1>
            <hr className='mt-5 mb-2 border-t border-[var(--color-Border-border-primary)]' />
            </div>
              <ul className="flex flex-col md:flex-row md:items-end gap-6">
                <li className='flex-1'><InputField label='Assign to group'  /></li>
                <li className=''><Button variant='primary' label='Select Category' className='!mt-0 !py-2 !px-3' /></li>
            </ul>

            <InputField label='Maximum number of people' value={50} error={true} helperText='(The premium support to add 50 candidates and there are 1 in your account, please contact us if need more.)' />
            <ul  className='flex flex-col gap-4 md:flex-row '>
              <InputField label='Valid Time' value='Jan 25, 2025 - 08:32 AM'   />
            <InputField label='To' value='Jan 25, 2025 - 08:32 AM'   />
            </ul>
          </div>

          <hr className='border-t border-[var(--color-Border-border-primary)]' />
          <div className="flex flex-col gap-6">
            <h1 className='text-[var(--color-Text-primary)] large-medium'>Registration Tips</h1>
            <div className="flex flex-col gap-4">
                <InputField label='Prompt when registration is not started' value='Registration is not open yet, please be patient!' classN='line-clamp-1'  />
                <InputField label='Prompt at the end of registration' value='The registration event is over and you are coming late!' classN='line-clamp-1'   />
            </div>
            <MessageAdjust  value='Be sure to check your personal information carefully before submitting your online registration information.'  />
            <MessageAdjust  value='The network is abnormal. Please check the network and resubmit.'  />
            <div className="flex flex-col gap-4">
                <h1 className='large-medium large-medium'>Jump to the specified page after successful registration</h1>
                <ul className='flex flex-col gap-4 items-start'>
                    <li className='flex items-center gap-2'><Radio /><h1 className='small-regular text-[var(--color-Text-secondary)]'>Not jump</h1></li>
                    <li className='flex items-center gap-2'><Radio /><h1 className='small-regular text-[var(--color-Text-secondary)]'>Manual jump</h1></li>
                    <li className='flex items-center gap-2'><Radio /><h1 className='small-regular text-[var(--color-Text-secondary)]'>Automatic jump</h1></li>
                    <li className='flex items-center gap-2'><Checkbox /><h1 className='small-regular text-[var(--color-Text-secondary)]'>Show share button</h1></li>
                    <li className='flex items-center gap-2'><Checkbox /><h1 className='small-regular text-[var(--color-Text-secondary)]'>Overwrite candidate information <span className='text-[var(--color-Text-tertiary)]'>(New registration information filled in by candidate will overwrite).</span></h1></li>
                    <li className='flex items-center gap-2'><Checkbox /><h1 className='small-regular text-[var(--color-Text-secondary)]'>Turn on slide verification</h1></li>
                                        <li className='flex items-center gap-2'><Checkbox /><h1 className='small-regular text-[var(--color-Text-secondary)]'>Start to Check  <span className='text-[var(--color-Text-tertiary)]'>(It is not supported to open after setting the registration fee).</span></h1></li>

                </ul>
            </div>

          </div>
        </div>
       
        
    </div>
    
    <div className="bg-[var(--color-Background-bg-secondary)] p-6 flex flex-col gap-3">
            <Button variant='secondary' label='Cancel' className='!mt-0'/>
            <Button variant='primary' label='Save' className='!mt-0' />
        </div>
      </main>
  )
}

export default Settings