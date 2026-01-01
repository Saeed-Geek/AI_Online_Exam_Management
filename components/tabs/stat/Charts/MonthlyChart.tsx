import Calendar from '@/components/icons/Calendar'
import ActiveRadio from '@/components/ui/ActiveRadio'
import MonthlyStackedBarChart from '@/components/ui/MonthlyStackedBarChart'
import ScoreOutput from '@/components/ui/ScoreOutput'
import React from 'react'

const MonthlyChart = () => {
  return (<>
   <div className="top border-b border-[var(--color-Border-border-primary)] p-3 bg-[var(--color-Background-bg-primary)]">
                          <ul className='flex justify-between items-center'>
                            <li><h1  className='medium-medium text-[var(--color-Text-primary)]'>Question difficulty percentage</h1></li>
                            <li>
                              <h1 className='flex items-center gap-2 medium-medium'>
                                <ScoreOutput variant='secondary' label='Last Years' rightIcon={<Calendar />} className='button-button-s !mt-0'  />
                              </h1>
                            </li>
                          </ul>
                        </div>
                  <div className="flex flex-col  justify-between h-[352px]  p-4 bg-[var(--color-Background-bg-secondary)] relative">
                    <ul className='flex items-center gap-4'>
                      <li><h1 className='flex gap-2 text-[var(--color-Text-secondary)] '><ActiveRadio bg='#9971F0' />No Diffculty set</h1></li>
                      <li><h1 className='flex gap-2 text-[var(--color-Text-secondary)]'><ActiveRadio bg='#46968A' />Easy</h1></li>
                      <li><h1 className='flex gap-2 text-[var(--color-Text-secondary)]'><ActiveRadio bg='#FF75E5' />Medium</h1></li>
                    </ul>
                    <MonthlyStackedBarChart  width="w-6" height="h-52" gap="gap-5" />
                    </div>
                    </>
  )
}

export default MonthlyChart