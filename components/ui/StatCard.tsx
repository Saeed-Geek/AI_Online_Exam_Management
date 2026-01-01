'use client'
import React from 'react'
import Smallbutton from './Smallbutton'
import RightUpTwo from '../icons/RightUpTwo'
import Squarepattern from '../icons/Squarepattern'
import PinkLine from '../icons/PinkLine'
import NotebookCheck from '../icons/NotebookCheck'
interface StatCardProps {
  title?: string
  countLabel?: string
  count?: number
  Icon?: React.ReactNode
  variant?: 'primary' | 'secondary'
  PatternGraphic?: React.ReactNode// NEW
  LineGraphic?: React.ReactNode       // NEW
  graphic?: boolean
}
const StatCard = (
    { title = 'Stat Card',
      countLabel = 'Count Label',
      count = 0,
        Icon = <NotebookCheck />,
        variant = 'primary',
        PatternGraphic = <Squarepattern color="var(--color-Background-bg-secondary)" strength={1} size={30} />, // NEW
        LineGraphic = <PinkLine/>,         // NEW
        graphic = true                   // NEW
    }: StatCardProps
) => {
  return (
    <div className='w-full border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden'>
      
      {/* Top */}
      <div className="top border-b border-[var(--color-Border-border-primary)] p-3 bg-[var(--color-Background-bg-primary)]">
        <ul className='flex justify-between items-center'>
          <li>
            <h1 className='flex items-center gap-2 medium-medium text-[var(--color-Text-primary)] '>
              <Smallbutton variant='secondary' icon={Icon}  />
              {title}
            </h1>
          </li>
          <li><RightUpTwo /></li>
        </ul>
      </div>

      {/* Bottom */}
      <div className="bottom p-3 bg-[var(--color-Background-bg-secondary)]">
        <ul className='flex items-center justify-between overflow-hidden'>
          
          <li className='flex flex-col gap-2'>
            <h1 className='small-regular text-[var(--color-Text-secondary)]'>
              {countLabel}
            </h1>
            <p className='heading-h5 text-[var(--color-Text-primary)]'>{count}</p>
          </li>

          {/* Graphic Section */}
          {graphic && (
            <li>
              <div className="h-[46px] w-[95px] relative">

                {/* PinkLine — now replaceable */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  {LineGraphic}
                </div>

                {/* Square Pattern — now replaceable */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full">
                  {PatternGraphic}
                </div>

              </div>
            </li>
          )}

        </ul>
      </div>

    </div>
  )
}

export default StatCard
