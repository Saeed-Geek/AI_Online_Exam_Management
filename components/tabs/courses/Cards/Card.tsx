import Squarepattern from '@/components/icons/Squarepattern'
import Button from '@/components/ui/Button'
import React from 'react'
import DATA from '@/components/tabs/courses/DATA.json'
import { shapes } from '../helpFuncs'
import Calendarcourse from '@/components/icons/Calendarcourse'
const Card = () => {

  return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 md:gap-6 ">
                    {DATA.map((item)=>(
                       <div className="w-full card p-3 border border-[var(--color-Border-border-primary)]  bg-[var(--color-Background-bg-secondary)] rounded-2xl">
                  <div className="flex flex-col gap-4">
                    <div className={`bg w-full h-[150px] ${item.bg} rounded-lg relative overflow-hidden`}>
                
                    {/* Gradient Outline Wrapper */}
                    <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] p-[2px] rounded-xl  z-20">
                      <div className={`
                          w-12 h-12 ${item.gra} rounded-xl
                          shadow-[0_0_8px_rgba(128,78,236,0.50),inset_0_-4px_8px_rgba(255,255,255,0.20)]
                          flex justify-center items-center
                      `}>
                        {shapes(item.shape)}
                      </div>
                    </div>
                    {/* Background pattern */}
                   <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10 ">
                           <Squarepattern  size={22} color={item.color} b={item.b} strength={0.5} />
                        </div>
                  </div>
                  <div className="content flex flex-col gap-4">
                    <h1 className='large-medium text-[var(--color-Text-primary)]'>{item.name}</h1>
                    <p className='medium-regular text-[var(--color-Text-secondary)]'>Course Duration about: 3 minutes 21 second</p>
                    <p className='medium-regular flex items-center gap-[13px] text-[var(--color-Text-secondary)]'>System Admin<hr className='w-0 h-[23px] border-l border-[var(--color-Border-border-secondary)]'/> Total 3 Chapters
                </p>
                <p className= 'medium-regular flex items-center gap-[9px] text-[var(--color-Text-secondary)]'><Calendarcourse/>Created on Jan 22, 2025</p>
                  </div>
                  <Button variant='secondary' label='View More' className='!mt-0'  />
                  </div>
                  
                </div>
                    ))}
            
                          </div>
  )
}

export default Card
