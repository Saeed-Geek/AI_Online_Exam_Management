import ActiveRadio from '@/components/ui/ActiveRadio'
import HorizontalStackBar from '@/components/ui/HorizontalStackBar'
import React, { memo } from 'react'

const HorizontalBarChart = () => {
      const ticks = [0,10,20,30,40,50,60,70,80,90,100];
    const passMark = 100;
  return (
      <div className="border border-[var(--color-Border-border-primary)] flex flex-col justify-between p-4 rounded-2xl gap-2">
                            <h1 className='medium-medium text-[var(--color-Text-primary)]'>Average Results For Test Questions</h1>
                            <ul className='grid grid-cols-2 md:grid-cols-4 items-center gap-2 justify-between'>
                              <li className='flex'><ActiveRadio bg="#804EEC" /><h1 className=' small-regular text-[var(--color-Text-secondary)] '>Easy questions</h1></li>
                              <li className='flex'><ActiveRadio bg="#58BBAC" /><h1 className=' small-regular text-[var(--color-Text-secondary)]'>Medium questions</h1></li>
                              <li className='flex'><ActiveRadio bg="#F0C24C" /><h1 className=' small-regular text-[var(--color-Text-secondary)]'>Diffcult questions</h1></li>
                              <li className='flex'><ActiveRadio bg="#DC6803" /><h1 className=' small-regular text-[var(--color-Text-secondary)]'>Hard questions</h1></li>
                            </ul>
                        
      {/* Container for stacked bars and vertical lines */}
      <div className="relative flex flex-col gap-6">
        
        {/* Horizontal Bars (stacked) */}
        <div className="flex flex-col gap-[31px] relative z-10" id="bars-container">
          <HorizontalStackBar title='Mathematic' passMark={100} segments={[
            { value: 20, color: "bg-[#804EEC]" },
            { value: 20, color: "bg-[#58BBAC]" },
            { value: 20, color: "bg-[#F0C24C]" },
            { value: 20, color: "bg-[#E38635]" },
          ]} />
    
          <HorizontalStackBar title='English 1' passMark={100} segments={[
            { value: 20, color: "bg-[#804EEC]" },
            { value: 40, color: "bg-[#58BBAC]" },
            { value: 10, color: "bg-[#F0C24C]" },
            { value: 30, color: "bg-[#E38635]" },
          ]} />
          <HorizontalStackBar title='Science 2' passMark={100} segments={[
            { value: 20, color: "bg-[#804EEC]" },
            { value: 20, color: "bg-[#58BBAC]" },
            { value: 20, color: "bg-[#F0C24C]" },
            { value: 20, color: "bg-[#E38635]" },
          ]} />
          <HorizontalStackBar title='Economics' passMark={100} segments={[
            { value: 20, color: "bg-[#804EEC]" },
            { value: 20, color: "bg-[#58BBAC]" },
            { value: 20, color: "bg-[#F0C24C]" },
            { value: 20, color: "bg-[#E38635]" },
          ]} />
    
          {/* Vertical dashed lines */}
          <div className="absolute top-0 left-[100px] w-[calc(100%-100px)] h-full z-0">
            {ticks.map((tick) => (
              <div
                key={tick + "-line"}
                className="absolute top-0 border-l border-dashed border-gray-300"
                style={{ left: `${tick}%`, height: '100%' }}
              />
            ))}
          </div>
        </div>
    
        {/* X-axis with Pass Marks */}
        <div className="flex w-full mt-2 relative z-10">
          {/* Left label column */}
          <div className="w-[100px]">
            <h1 className='small-medium text-[var(--color-Text-secondary)]'>Pass Marks :</h1>
          </div>
    
          {/* Tick labels */}
          <div className="flex-1 relative mt-[1px]">
            {ticks.map((tick) => (
              <span
                key={tick}
                className="absolute text-[var(--color-Text-secondary)] small-regular"
                style={{ left: `${tick}%`, transform: "translateX(-50%)" }}
              >
                {tick}
              </span>
            ))}
          </div>
        </div>
    
      </div>
    </div>
  )
}

export default HorizontalBarChart