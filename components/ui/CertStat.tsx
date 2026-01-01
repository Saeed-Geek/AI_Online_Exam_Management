import React from 'react'
import Smallbutton from './Smallbutton'
import Dot from '../icons/Dot'
import CertStatCard from './CertStatCard'
import RghtUpLineGreen from '../icons/RghtUpLineGreen'
import RightDownLine from '../icons/RightDownLine'

const CertStat = () => {
  return <>
  <div className="top border-b border-[var(--color-Border-border-primary)] p-4 bg-[var(--color-Background-bg-primary)]">
                          <ul className='flex justify-between items-center'>
                            
                            <li><h1  className='medium-medium text-[var(--color-Text-primary)]'>Certificates Statistics</h1></li>
                            <li>
                              <h1 className='flex items-center gap-2 medium-medium'>
                                <Smallbutton variant='secondary' icon={<Dot />} />
                              </h1>
                            </li>
                          </ul>
                        </div>
                  <div className="flex w-full   px-4 py-8 bg-[var(--color-Background-bg-secondary)] relative">
                    <ul className='flex w-full justify-between gap-2'>
                      <li className='h-full'>
                        <div className="flex  gap-2 h-full">
                            <div className="w-1 h-full  border-l border-[var(--color-Border-border-primary)] border-dashed "></div>
                            <CertStatCard
                                label="Templates"
                                percentage="100%"
                                numberLabel="Number 12"
                                gradientFrom="from-blue-200"
                                gradientTo="to-blue-400"
                                icon={<RghtUpLineGreen />}
                                />
                        </div>
                      </li>
                       <li className='h-full'>
                        <div className="flex  gap-2 h-full">
                            <div className="w-1 h-full  border-l border-[var(--color-Border-border-primary)] border-dashed "></div>
                            <CertStatCard
                                label="Total issued"
                                percentage="20%"
                                numberLabel="Number 02"
                                gradientFrom="from-[#FF94EB]"
                                gradientTo="to-[#F654D8]"
                                icon={<RightDownLine />}
                                />
                        </div>
                      </li>
                       <li className='h-full'>
                        <div className="flex  gap-2 h-full">
                            <div className="w-1 h-full  border-l border-[var(--color-Border-border-primary)] border-dashed "></div>
                            <CertStatCard
                                label="Exam takers"
                                percentage="50%"
                                numberLabel="Number 21"
                                gradientFrom="from-[#B18DFF]"
                                gradientTo="to-[#804EEC]"
                                icon={<RghtUpLineGreen />}
                                />
                        </div>
                      </li>
                      

                    </ul>
                    
                    </div>
  </>
    
  
}

export default CertStat
