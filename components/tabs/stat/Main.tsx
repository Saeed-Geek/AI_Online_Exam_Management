'use client'
import BoardTasks from '@/components/icons/BoardTasks'
import Calendar from '@/components/icons/Calendar'
import GreenLine from '@/components/icons/GreenLine'
import NotebookCheck from '@/components/icons/NotebookCheck'
import OrangeDiploma from '@/components/icons/OrangeDiploma'
import OrangeLine from '@/components/icons/OrangeLine'
import PinkLine from '@/components/icons/PinkLine'
import RightUpTwo from '@/components/icons/RightUpTwo'
import YellowGroup from '@/components/icons/YellowGroup'
import YellowLine from '@/components/icons/YellowLine'
import RadarChart from '@/components/ui/RadarChart'
import ScoreOutput from '@/components/ui/ScoreOutput'
import Smallbutton from '@/components/ui/Smallbutton'
import StatCard from '@/components/ui/StatCard'
import MonthlyStackedBarChart from '@/components/ui/MonthlyStackedBarChart'
import React from 'react'
import ActiveRadio from '@/components/ui/ActiveRadio'
import CertStatCard from '@/components/ui/CertStatCard'
import CertStat from '@/components/ui/CertStat'
import AnalsTable from '@/components/ui/AnalsTable'
import SignupStat from '@/components/ui/SignupStat'
import MonthlyChart from './Charts/MonthlyChart'
import RChart from './Charts/RChart'
import Charts from './Charts/Charts'
import Statistics from './Statistics/Statistics'
import Analysis from './Analysis/Analysis'

const Main = () => {
  const chartData = [
  { month: "Jan", segments: [
      { value: 40, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 30, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 30, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  },
  { month: "Feb", segments: [
      { value: 40, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 20, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 30, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  },
   { month: "Mar", segments: [
      { value: 20, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 20, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 30, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  },
   { month: "Apr", segments: [
      { value: 50, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 25, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 15, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }
 , { month: "May", segments: [
      { value: 25, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 25, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 26, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }, { month: "Jun", segments: [
      { value: 50, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 17, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 15, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }, { month: "Jul", segments:[
      { value: 25, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 20, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 35, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }, { month: "Aug", segments: [
      { value: 25, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 45, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 15, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }, { month: "Sep", segments: [
      { value: 50, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 15, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 10, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }, { month: "Oct", segments: [
      { value: 45, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 20, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 10, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }, { month: "Nov", segments:[
      { value: 20, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 40, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 30, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }, { month: "Dec", segments: [
      { value: 10, color: "bg-[#9971F0]", borderColor: "border-[#804EEC]" },
      { value: 20, color: "bg-[#79C9BD]", borderColor: "border-[#58BBAC]" },
      { value: 20, color: "bg-[#F3CE70]", borderColor: "border-[#F0C24C]" },
    ]
  }
];
  return (
    <main className='p-6 bg-[var(--color-Background-bg-secondary)]'>
        <div className="wrapper flex flex-col gap-6">
           <Statistics />
            <Charts />
            <Analysis />
        </div>
    </main>
  )
}

export default Main
