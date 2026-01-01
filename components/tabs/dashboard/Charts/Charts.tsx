import React from 'react'
import BarChart from './BarChart'
import HorizontalBarChart from './HorizontalBarChart'

const Charts = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                      <BarChart />
                      <HorizontalBarChart />
    </div>    
  )
}

export default Charts
