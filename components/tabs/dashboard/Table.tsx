import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import DashTable from '@/components/ui/DashTable'
import Pagination from '@/components/ui/Pagination'
import {INFO} from '@/components/tabs/dashboard/INFO';
import React from 'react'
import Chip from '@/components/ui/Chip'
import ScoreOutput from '@/components/ui/ScoreOutput'
import ProgressBars from '@/components/ui/ProgressBars'
import BarProg from '@/components/ui/BarProg'
import EmailLarge from '@/components/icons/EmailLarge';
import { DashInfo } from '@/components/tabs/dashboard/INFO';
const Table = () => {
  return (
      <div className="overflow-x-auto px-6 pb-6  ">
                        <div className="w-max min-w-full border border-[var(--color-Border-border-primary)] rounded-2xl bg-[var(--color-Background-bg-secondary)] overflow-hidden ">
                          <div className="max-w-[303px] md:max-w-full top-tab flex flex-col gap-6 md:gap-none md:flex-row md:justify-between md:items-center p-6">
                          <div className="md:w-[191px]">
                            <h1 className='medium-medium text-[var(--color-Text-primary)]'>Browse test results</h1>
                          </div>
                          <ul className=" flex flex-col md:flex-row  gap-3">
                          <li><Button variant='secondary' className='!mt-0 !px-3 !py-2' label='Send Certificates' leftIcon={<EmailLarge />} />
            </li>
                   
                        </ul>
                        </div>
               <div className="overflow-x-auto w-full">
              <table className="w-full min-w-[1024px]">
                <thead className="bg-[var(--color-Background-bg-primary)]">
                  <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
                    <th className="px-3 w-[200px]">
                      <div className="flex items-center gap-2">
                        <Checkbox />
                        <span>Name</span>
                      </div>
                    </th>
            
                    <th className="px-3 ">Total Score</th>
                    <th className="px-3 ">Score Reasoning</th>
                    <th className="px-3 ">Time</th>
                    <th className="px-3 ">Score Analysis</th>
                    <th className="px-3 ">Start Date</th>
                    <th className="px-3">Score Generic</th>
                    <th className="px-3 " >Action</th>
                  </tr>
                </thead>
            
                <tbody>
                  {INFO.map((item:DashInfo) => (
  <DashTable
    key={item.sun.name}
   item={item}
  />
))}
                </tbody>
              </table>
            </div>
              <Pagination />
                        </div>
                    </div>
  )
}

export default Table