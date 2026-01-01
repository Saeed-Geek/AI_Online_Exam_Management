import Barchart from '@/components/icons/Barchart'
import Diploma from '@/components/icons/Diploma'
import Greenchart from '@/components/icons/Greenchart'
import HelpIcon from '@/components/icons/HelpIcon'
import Rightdown from '@/components/icons/Rightdown'
import RightUp from '@/components/icons/RightUp'
import UserGroup from '@/components/icons/UserGroup'
import ProgressChart from '@/components/ui/ProgressChart'
import Smallbutton from '@/components/ui/Smallbutton'
import React from 'react'
import GradeCard from './GradeCard'
import ActiveStudent from './ActiveStudent'
import Questionts from './Questionts'
const Cards = () => {
  return (
    <div className="top grid grid-cols-1 min-[1024px]:grid-cols-2 xl:grid-cols-3 gap-6 items-center">
                    <GradeCard />
                   <ActiveStudent />
                    <Questionts />
    </div>
  )
}

export default Cards
