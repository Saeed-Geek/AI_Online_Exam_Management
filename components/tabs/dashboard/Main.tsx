'use client'

import Cards from './Cards/Cards'

import Charts from './Charts/Charts'
import Table from './Table'
const Main = () => {
  
  return (
    <div className="bg-[var(--color-Background-bg-secondary)]">
              <main className="min-w-0 flex-1 p-6 flex flex-col gap-6">
                <Cards />
                <Charts />
            </main >
                <Table />
          </div>
  )
}

export default Main
