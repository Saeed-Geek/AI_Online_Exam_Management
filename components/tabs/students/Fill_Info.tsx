import Plus from '@/components/icons/Plus'
import Button from '@/components/ui/Button'
import React from 'react'
import Image from 'next/image'
import InputField from '@/components/ui/InputField'
const Fill_Info = () => {
  return (
    <>
    <main  className='flex gap-6  min-h-screen p-6'>
        <div className="bg-[var(--color-Background-bg-secondary)]  border-[var(--color-Border-border-primary)] flex-1">
            <div className="p-4 border-b border-[var(--color-Border-border-primary)] ">
                <Button variant='primary' icon={<Plus />} label='Add New Items' className='!mt-0' />
            </div>
            <ul className='flex flex-col gap-2 mt-6 p-4 pt-0'>
                <li className='bg-[var(--color-Background-bg-primary-hover)] border border-[var(--color-Border-border-focused)] rounded-sm p-3 '><h1 className='text-[#804EEC] large-medium'>Name</h1></li>
                <li className='bg-[var(--color-Background-bg-primary)] p-3'><h1 className='text-[var(--color-Text-secondary)] large-regular'>Email</h1></li>
                <li className='bg-[var(--color-Background-bg-primary)] p-3'><h1 className='text-[var(--color-Text-secondary)] large-regular'>Gender</h1></li>
                <li className='bg-[var(--color-Background-bg-primary)] p-3'><h1 className='text-[var(--color-Text-secondary)] large-regular'>Mobile Number</h1></li>
                <li className='bg-[var(--color-Background-bg-primary)] p-3'><h1 className='text-[var(--color-Text-secondary)] large-regular'>ID Number</h1></li>
                <li className='bg-[var(--color-Background-bg-primary)] p-3'><h1 className='text-[var(--color-Text-secondary)] large-regular'>Student ID</h1></li>
                <li className='bg-[var(--color-Background-bg-primary)] p-3'><h1 className='text-[var(--color-Text-secondary)] large-regular'>Class</h1></li>
                <li className='bg-[var(--color-Background-bg-primary)] p-3'><h1 className='text-[var(--color-Text-secondary)] large-regular'>Department</h1></li>
                <li className='bg-[var(--color-Background-bg-primary)] p-3 '><h1 className='text-[var(--color-Text-secondary)] large-regular'>Password</h1></li>
            </ul>
        </div>
        <div className="flex-2">
            <div className="p-4 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h1 className='text-[var(--color-Text-primary)] heading-h5'>Fill in the Information</h1>
                <p className='text-[var(--color-Text-secondary)] medium-regular'>Sure to fill info completely and check it.</p>
              </div>
              <hr className='border-t border-[var(--color-Border-border-primary)]' />
              <div className="flex flex-col gap-4">
                <InputField label='Name' value='Name' />
                <InputField label='Email' value='Enter Email' disabled />
                <InputField label='Gender' value='Enter Gender' disabled />
                <InputField label='Mobile Number' value='Enter Mobile Number' disabled />
                <InputField label='ID Number' value='Enter ID Number' disabled />
                <InputField label='Student ID' value='Enter Student ID' disabled />
                <InputField label='Class' value='Enter Class' disabled />
                <InputField label='Department' value='Enter Department' disabled />
                <InputField label='Password' value='Enter Password' disabled />

              </div>
            </div>
        </div>
        <div className="flex-1 bg-[var(--color-Background-bg-secondary)] border-[var(--color-Border-border-primary)] p-6">
            <div className="flex flex-col gap-4">
                            <h1 className='inline-flex items-center gap-0.5 text-sm font-medium  leading-4 ' >Cover Picture Photo</h1>
                            <div className="border border-[var(--color-Border-border-focused)] border-dashed bg-[var(--color-Background-bg-primary)] rounded-2xl flex flex-col items-center justify-center gap-6 px-[24px] py-[30px] ">
                                <Image src="/images/img_upload.png" alt="cover"  width={60} height={49}/>
                              <div className="flex flex-col items-center gap-3 text-center">
                                                  <p className='medium-medium text-[var(--color-Text-primary)]'>Click or Drop your picture here, or <span className='text-[var(--color-Border-border-pink)]'>Browse</span></p>
                                <Button variant='primary' label='Upload Picture'  />
                              </div>               
                            </div>
                          </div>
        </div>
    </main>
    <ul className="bg-[var(--color-Background-bg-secondary)] p-6 flex justify-end gap-3">
                <li><Button variant='secondary' label='Cancel' className='!mt-0 !py-2 !px-3'/></li>
                <li><Button variant='primary' label='Continue' className='!mt-0 !py-2 !px-3' />
</li>
            </ul>
    </>
  )
}

export default Fill_Info