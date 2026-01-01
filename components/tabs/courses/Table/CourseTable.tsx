import TableRow from '@/components/ui/TableRow'
import React from 'react'
import CORSDATA from '@/components/tabs/courses/CORDATA.json'
import Checkbox from '@/components/ui/Checbox'

const CourseTable = () => {
  return (
    <div className="overflow-x-auto w-full">
  <table className="w-full min-w-[1024px]">
    <thead className="bg-[var(--color-Background-bg-primary)]">
      <tr className="h-12 px-3 text-left text-sm font-normal text-[var(--color-Text-primary)]">
        <th className="px-3">
          <div className="flex items-center gap-2">
            <Checkbox />
            <span >No</span>
          </div>
        </th>

        <th className="px-3">File Name</th>
        <th className="px-3">Type</th>
        <th className="px-3">Size</th>
        <th className="px-3">Upload Time</th>
        <th className="px-3">Category</th>
        <th className="px-3">Action</th>
      </tr>
    </thead>

    <tbody>
      {CORSDATA.map((item) => (
        <TableRow
          key={item.no}
         item={item}
        />
      ))}
    </tbody>
  </table>
</div>
  )
}

export default CourseTable
