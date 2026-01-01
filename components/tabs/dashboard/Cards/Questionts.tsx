import Greenchart from '@/components/icons/Greenchart'
import HelpIcon from '@/components/icons/HelpIcon'
import Rightdown from '@/components/icons/Rightdown'
import Smallbutton from '@/components/ui/Smallbutton'
import React, { memo } from 'react'

const Questionts = () => {
  return (
    <div className=" p-4 bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] rounded-xl overflow-hidden">
                        <div className="grid grid-cols-1 gap-6">
                           
                            <ul className='flex justify-between gap-2'>
                              <li> <div className="flex flex-col gap-3">
                                <h1 className='small-medium text-[var(--color-Text-secondary)]'>Questions</h1>
                                <div className="flex flex-col gap-[6px]">
                                    <h2 className='heading-h5 text-[var(--color-Text-primary)]'>64</h2>
                                    <p className='text-[var(--color-Badge-orange)] small-medium flex  items-center'><Rightdown/>+6.354%</p>
                                </div>
                            </div></li>
                                <li><Greenchart /></li>
                            </ul>
                            <div className="hart">
                                 <ul className='flex items-center gap-2'>
                                <li><Smallbutton  icon={<HelpIcon />} variant='secondary' className='w-[46px] h-[46px]'  /></li>
                                <li>
                                    <p className='small-regular text-[var(--color-Text-secondary)]'>yearly student exam test online system monthly time remaining</p>
                                </li>
                            </ul>
                            </div>
                         
                        </div>
                 
                    </div>
  )
}

export default Questionts
