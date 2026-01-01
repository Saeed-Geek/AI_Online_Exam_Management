import React from 'react'
import RChart from './RChart'
import MonthlyChart from './MonthlyChart'

const Charts = () => {
  return (
               <ul className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <li className=' rounded-2xl overflow-hidden border border-[var(--color-Border-border-primary)] bg-[var(--color-Background-bg-primary)]'>
                  <RChart />
                </li>
                <li className=' rounded-2xl overflow-hidden border border-[var(--color-Border-border-primary)] bg-[var(--color-Background-bg-primary)]'>
                  <MonthlyChart />
                </li>
            </ul>
  )
}

export default Charts