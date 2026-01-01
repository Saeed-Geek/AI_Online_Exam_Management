import Barchart from '@/components/icons/Barchart'
import RightUp from '@/components/icons/RightUp'
import UserGroup from '@/components/icons/UserGroup'
import Smallbutton from '@/components/ui/Smallbutton'
import React, { memo } from 'react'

const ActiveStudent = () => {
  return (
     <div className=" p-4 bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] rounded-xl overflow-hidden">
                        <div className="grid grid-cols-1 gap-5">
                            <ul className='flex justify-between gap-2'>
                              <li> <div className="flex flex-col gap-3">
                                <h1 className='small-medium text-[var(--color-Text-secondary)]'>New Active Student</h1>
                                <div className="flex flex-col gap-[6px]">
                                    <h2 className='heading-h5 text-[var(--color-Text-primary)]'>536</h2>
                                    <p className='text-[var(--color-Badge-success)] flex  items-center'><RightUp/>+6.354%</p>
                                </div>
                            </div></li>
                                <li><Smallbutton  icon={<UserGroup />} variant='secondary' className='w-[46px] h-[46px]'  /></li>
                            </ul>
                            <div className="hart">
                              <Barchart />
                            </div>
                        </div>
                    </div>
  )
}

export default ActiveStudent
