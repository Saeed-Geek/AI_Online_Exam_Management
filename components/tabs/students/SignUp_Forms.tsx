import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import SelectField from '@/components/ui/SelectField'
import React from 'react'
import Image from 'next/image'
import Cross from '@/components/icons/Cross'
import StudentTable from '@/components/ui/StudentTable'
import Checkbox from '@/components/ui/Checbox'
import Search_Input from '@/components/ui/Search'
import Arrowdown from '@/components/icons/arrowdown'
import Tagstroke from '@/components/icons/Tagstroke'
import Documentstroke from '@/components/icons/Documentstroke'
import Plus from '@/components/icons/Plus'
import Pagination from '@/components/ui/Pagination'
import ScoreOutput from '@/components/ui/ScoreOutput'
import Chip from '@/components/ui/Chip'
import BarProg from '@/components/ui/BarProg'
import Signupform from '@/components/ui/Signupform'
import LayersGreen from '@/components/icons/LayersGreen'
import WalletIcon from '@/components/icons/WalletIcon'
import BarsGreen from '@/components/icons/BarsGreen'
import ChartOrange from '@/components/icons/ChartOrange'
import NotebookOrange from '@/components/icons/NotebookOrange'
import BarsYellow from '@/components/icons/BarsYellow'
import PinkBars from '@/components/icons/PinkBars'
import YellowNotebookCheck from '@/components/icons/YellowNotebookCheck'
import SignupTable from '@/components/ui/SignupTable'
import SFDATA from '@/components/tabs/students/SFDATA.json'
import Cards from './Cards/Cards'
import SFHeader from './Header/SFHeader'
import STTableHeader from './Table/STTableHeader'
import SFTableDown from './Table/SFTableDown'
const SignUp_Forms = ({setShowCreateExam}:any) => {
    
  return (
   <div className="bg-[var(--color-Background-bg-secondary)] p-6">
          <main className="min-w-0 flex-1 pb-6 ">
           <SFHeader  />
            <Cards />
        </main >
            <div className="overflow-x-auto    ">
                <div className="w-max min-w-full border border-[var(--color-Border-border-primary)] rounded-2xl bg-[var(--color-Background-bg-secondary)] overflow-hidden ">
                  <STTableHeader />
        <SFTableDown />
      <Pagination />
                </div>
            </div>
      </div>
  )
}

export default SignUp_Forms
