import React from 'react'
import Smallbutton from './Smallbutton'
import Dot from '../icons/Dot'
import Button from './Button'
import RegistrationStatsCard from './RegistrationStatsCard'

const SignupStat = () => {
  return (<>
     <div className="top border-b border-[var(--color-Border-border-primary)] p-4 bg-[var(--color-Background-bg-primary)]">
                              <ul className='flex justify-between items-center'>
                                
                                <li><h1  className='medium-medium text-[var(--color-Text-primary)]'>Analysis of prize quizzes</h1></li>
                                <li>
                                    <Button variant='secondary' label='View more' className='!mt-0 !px-3 !py-2 ' />
                                  
                                </li>
                              </ul>
                            </div>
                     <div className="  bg-[var(--color-Background-bg-secondary)] relative box-border py-4">
                               <RegistrationStatsCard
  title="Number of people registered"
  value="42.647,94"
  percentageChange="9.64%"
  indicatorColor="outline-Success-600"
  bars={[
    { width: "w-40", from: "from-[#B18DFF]", to: "to-[#804EEC]" },
    { width: "w-24", from: "from-[#FF94EB]", to: "to-[#F654D8]" },
    { width: "w-14", from: "from-[#7BF1DF]", to: "to-[#3EC8B3]" }
  ]}
  items={[
    { label: "Total Registration Student", value: "7.674", color: "#804EEC" },
    { label: "Total Registration Online Exam", value: "64", color: "#58BBAC" },
    { label: "Total Registration People", value: "435", color: "#FF75E5" }
  ]}
/>
                     </div>
  </>
    
  )
}

export default SignupStat
