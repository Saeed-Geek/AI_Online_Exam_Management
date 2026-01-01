import AnalsTable from '@/components/ui/AnalsTable'
import CertStat from '@/components/ui/CertStat'
import SignupStat from '@/components/ui/SignupStat'
import React from 'react'

const Analysis = () => {
  return (
              <ul className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6'>
                  <li>
                    <ul>
                      <li className='border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden'><CertStat /></li>                  
                    </ul>
                  </li>
                  <li className=' border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden bg-[var(--color-Background-bg-secondary)]'><AnalsTable />
    </li>
               <li className=' border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden bg-[var(--color-Background-bg-secondary)] box-border'><SignupStat />
    </li>
                </ul>
  )
}

export default Analysis