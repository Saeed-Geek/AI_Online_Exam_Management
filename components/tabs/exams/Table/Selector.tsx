import Arrowdown from '@/components/icons/arrowdown'
import Button from '@/components/ui/Button'
import Search_Input from '@/components/ui/Search'
import React from 'react'

const Selector = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 w-full">
    <ul className="w-full md:w-auto">
        <li><Search_Input showShortcut={false}  /></li>
    </ul>
    <ul className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
        <li><Button label="Exam status" rightIcon={<Arrowdown />} variant="secondary" className='!m-0'/></li>
        <li><Button label="Add New Category"  variant="secondary" className='!mt-0'/></li>
    </ul>
    </div>
  )
}

export default Selector
