import Diploma from '@/components/icons/Diploma'
import RightUp from '@/components/icons/RightUp'
import ProgressChart from '@/components/ui/ProgressChart'
import Smallbutton from '@/components/ui/Smallbutton'
import { memo } from 'react'

const GradeCard = () => {
  return (
    <div className="o p-4 bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] rounded-xl flex items-center justify-between">
                        <div className="l">
                           <div className="flex flex-col gap-6 w-[192px]">
                             <div className="flex flex-col gap-3">
                                <h1 className='small-medium text-[var(--color-Text-secondary)]'>Need to grade</h1>
                                <div className="flex flex-col gap-[6px]">
                                    <h2 className='heading-h5 text-[var(--color-Text-primary)]'>87% <span className='medium-medium'>Grade </span></h2>
                                    <p className='text-[var(--color-Badge-success)] flex  items-center'><RightUp/>+4.56%</p>
                                </div>
                            </div>
                            <ul className='flex items-center gap-2'>
                                <li><Smallbutton  icon={<Diploma />} variant='secondary' className='w-[46px] h-[46px]'  /></li>
                                <li>
                                    <p className='small-regular text-[var(--color-Text-secondary)]'>yearly student exam test online system</p>
                                </li>
                            </ul>
                           </div>
                        </div>
                        <div className="relative  flex items-center justify-center bg-transparent">
                            <ProgressChart />
                           {/* Inner white circle with soft shadows */}
                            <div
                              className="absolute rounded-full bg-[var(--color-Background-bg-secondary)]"
                              style={{
                                width: "calc(100% - 35px)",   // slightly smaller than outer circle
                                height: "calc(100% - 35px)",
                                boxShadow: `
                                  0px 2.77px 2.21px rgba(179,158,158,0.02),
                                  0px 6.65px 5.32px rgba(179,158,158,0.03),
                                  0px 12.52px 10.02px rgba(179,158,158,0.04),
                                  0px 22.34px 17.87px rgba(179,158,158,0.04),
                                  0px 41.78px 33.42px rgba(179,158,158,0.05),
                                  0px 100px 80px rgba(179,158,158,0.07)
                                `,
                              }}
                            />
                            {/* Center percentage text */}
                            <div className="absolute w-14 h-7 flex items-center justify-center text-[var(--color-Text-primary)] text-2xl font-bold font-['Host_Grotesk'] leading-8">
                              87%
                            </div>
                            </div>
                    </div>
  )
}

export default GradeCard
