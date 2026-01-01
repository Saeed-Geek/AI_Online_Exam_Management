import Button from '@/components/ui/Button'
import React, { memo } from 'react'

const startRecognition = () => {
  return (
     <div className="flex flex-col gap-6 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)]  rounded-2xl h-[665px]  ">
                     <ul className="  flex flex-col gap-6 border-b-1 border-[var(--color-Border-border-primary)] p-4 md:flex-row md:items-center md:justify-between ">
                        <li><h1 className='large-medium text-[var(--color-Text-primary)]'>Method 1 : Copy and paste questions</h1></li>
                        <li><Button variant='primary' label='Start recognition' className='!mt-0 !py-2 !px-3' /></li>
                           </ul>
                    <div className="medium-regular text-[var(--color-Text-tertiary)] flex flex-col gap-6 px-4">
                        <p className='medium-regular text-[var(--color-Text-tertiary)]'>Please type or paste the text of questions, for example:</p>
                        <div className="q_1 flex flex-col gap-6">
                            <p className='medium-regular text-[var(--color-Text-tertiary)]'>1.The highest percentage of water of organ in body is: (C)</p>    
                            <ul>
                                <li>A.liver</li>
                                <li>B.kindney</li>
                                <li>C.eyeball</li>
                                <li>D.heart</li>
                            </ul>
                        </div>
                        <div className="q_1 flex flex-col gap-6">
                            <p className='medium-regular text-[var(--color-Text-tertiary)]'>2.In Blender, the shortcuts of move, scale, rotate are ( ABC )?</p>    
                            <ul>
                                <li>A.Move is G</li>
                                <li>B.Scale is S</li>
                                <li>C.Rotate is R</li>
                                <li>D.Move is T</li>
                            </ul>
                        </div> 
                        <div className="q_1 flex flex-col gap-6">
                            <p className='medium-regular text-[var(--color-Text-tertiary)]'>Sharks are mammals. ( False )</p>    
                            
                        </div>             
                        </div>
                  </div>
  )
}

export default memo(startRecognition)