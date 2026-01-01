import Calendar from '@/components/icons/Calendar'
import RadarChart from '@/components/ui/RadarChart'
import ScoreOutput from '@/components/ui/ScoreOutput'
import React from 'react'

const RChart = () => {
  return (
    <>
    <div className="top border-b border-[var(--color-Border-border-primary)] p-3 bg-[var(--color-Background-bg-primary)]">
                          <ul className='flex justify-between items-center'>
                            
                            <li><h1  className='medium-medium text-[var(--color-Text-primary)]'>Question type percentage</h1></li>
                            <li>
                              <h1 className='flex items-center gap-2 medium-medium'>
                                <ScoreOutput variant='secondary' label='Last Years' rightIcon={<Calendar />} className='button-button-s !mt-0'  />
                              </h1>
                            </li>
                          </ul>
                        </div>
                  <div className="flex h-[352px] justify-center items-center p-6 bg-[var(--color-Background-bg-secondary)] relative">
                    <RadarChart  />
                  </div>                     
                            
    </>
  )
}

export default RChart