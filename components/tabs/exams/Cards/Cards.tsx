import Calendarcourse from '@/components/icons/Calendarcourse'
import Squarepattern from '@/components/icons/Squarepattern'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Image from 'next/image'
import React from 'react'
import DATA from '@/components/tabs/exams/DATA.json'
const Cards = () => {
  return (
      <div className="cards grid grid-cols-1 md:grid-cols-3 gap-6">
        {DATA.map((item)=>(
            <div key={item.img} className="w-full card p-3 border border-[var(--color-Border-border-primary)] bg-[var(--color-Background-bg-primary)] rounded-2xl">
                      <div className="flex flex-col gap-4">
                        <div className={`bg w-full h-[191px] ${item.bg} outline outline-1 outline-offset-[-1px] ${item.outline} rounded-lg relative overflow-hidden`}>
                        {/* Gradient Outline Wrapper */}
                        <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] p-[2px] rounded-xl  z-20 w-[325px] h-[136px]">
                        <Image
                            src={item.img}
                            alt=""
                            fill
                            className="object-cover"
                          />
                          </div>
                    
                        {/* Background pattern */}
                        <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10 " style={{ width: "335px", height: "175px" }}>
                           <Squarepattern  size={40} color={item.color} b={item.b} strength={1} />
                        </div>
                    
                      </div>
                        <div className="content flex flex-col gap-4">
                            <div className='flex items-center justify-between'>
                            <h1 className='large-medium text-[var(--color-Text-primary)]'>Years Change Exam</h1>
                            <Chip label={item.chip.label} bgColor={item.chip.bgColor} borderColor={item.chip.borderColor} textColor={item.chip.textColor} className='  !px-3 !py-1' />
                            </div>
                            <p className='medium-regular flex items-center gap-[13px] text-[var(--color-Text-secondary)]'>Default category<hr className='w-0 h-[23px] border-l border-[var(--color-Border-border-secondary)]'/> Preselected questions</p>
                            <p className= 'medium-regular flex items-center gap-[9px] text-[var(--color-Text-secondary)]'><Calendarcourse/>Created on Jan 22, 2025</p>
                        </div>
                      <Button variant='secondary' label='View More' className='!mt-0'  />
                      </div>
                    </div>
        ))}  
                     </div>
  )
}

export default Cards
