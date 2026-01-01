import Button from '@/components/ui/Button'
import React from 'react'

const BIHeader = () => {
  return (
     <div className="top flex flex-col gap-6 md:gap-none  md:flex-row md:justify-between md:items-center">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Batch Import</h1>
                <ul className="flex flex-col md:flex-row md:items-center gap-4 md:gap-3 ">
                    <li><Button variant='primary' className='!mt-0'  label='File Import'  /></li>
                </ul>
            </div>
  )
}

export default BIHeader