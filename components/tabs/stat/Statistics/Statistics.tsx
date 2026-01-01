import BoardTasks from '@/components/icons/BoardTasks'
import GreenLine from '@/components/icons/GreenLine'
import NotebookCheck from '@/components/icons/NotebookCheck'
import OrangeDiploma from '@/components/icons/OrangeDiploma'
import OrangeLine from '@/components/icons/OrangeLine'
import PinkLine from '@/components/icons/PinkLine'
import YellowGroup from '@/components/icons/YellowGroup'
import YellowLine from '@/components/icons/YellowLine'
import StatCard from '@/components/ui/StatCard'
import React from 'react'

const Statistics = () => {
  return (
     <ul  className='grid  md:grid-cols-2 xl:grid-cols-4 items-center gap-6'>
                <li><StatCard title='Exam statistics' countLabel='Total Exam' count={27} LineGraphic={<PinkLine />} Icon={<NotebookCheck/>} /></li>
                <li><StatCard title='Question statistics' countLabel='Total Question' count={20} LineGraphic={<GreenLine />} Icon={<BoardTasks/>} /></li>
                <li><StatCard title='Student statistics' countLabel='Total Student' count={123} LineGraphic={<YellowLine />} Icon={<YellowGroup/>} /></li>
                <li><StatCard title='Prize quiz statistics' countLabel='Total Prize quiz' count={9} LineGraphic={<OrangeLine />} Icon={<OrangeDiploma/>} /></li>
            </ul>
  )
}

export default Statistics