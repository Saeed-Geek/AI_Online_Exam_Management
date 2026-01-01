import BarsGreen from '@/components/icons/BarsGreen'
import BarsYellow from '@/components/icons/BarsYellow'
import ChartOrange from '@/components/icons/ChartOrange'
import LayersGreen from '@/components/icons/LayersGreen'
import NotebookOrange from '@/components/icons/NotebookOrange'
import PinkBars from '@/components/icons/PinkBars'
import WalletIcon from '@/components/icons/WalletIcon'
import YellowNotebookCheck from '@/components/icons/YellowNotebookCheck'
import Signupform from '@/components/ui/Signupform'
import React, { memo } from 'react'

const Cards = () => {
  return (
                  <ul className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mt-6'>
                <li className='p-4 border border-[var(--color-Border-border-primary)] overflow rounded-2xl'><Signupform icon={<LayersGreen  />} title='04' desc='Weekly Sign-up' graphic={<BarsGreen />} /></li>
                <li className='p-4 border border-[var(--color-Border-border-primary)] overflow rounded-2xl'><Signupform icon={<NotebookOrange  />} title='12' desc='Monthly Sign-up' graphic={<ChartOrange />}/></li>
                <li className='p-4 border border-[var(--color-Border-border-primary)] overflow rounded-2xl'><Signupform icon={<YellowNotebookCheck />} title='$63.657' desc='Total Income' graphic={<BarsYellow />} /></li>
                <li className='p-4 border border-[var(--color-Border-border-primary)] overflow rounded-2xl'><Signupform icon={<WalletIcon color='#804EEC' />} title='$23.546' desc='Monthly Income' graphic={<PinkBars />} /></li>

            </ul>
  )
}

export default memo(Cards)
