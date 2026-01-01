import DocumentSt from '@/components/icons/DocumentSt'
import Filter from '@/components/icons/Filter'
import Button from '@/components/ui/Button'
import React, { memo } from 'react'

const Header = () => {
  return (
    <div className="top flex flex-col gap-6 md:gap-none  md:flex-row md:justify-between md:items-center">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Results Database</h1>
                <ul className="flex flex-col md:flex-row md:items-center gap-4 md:gap-3 ">
                    <li><Button variant='secondary' className='!mt-0'  label='Filters' leftIcon={<Filter />}  /></li>
                    <li><Button variant='secondary' className='!mt-0'  label='Grouping' leftIcon={<DocumentSt />} /></li>
                </ul>
            </div>
  )
}

export default memo(Header)
