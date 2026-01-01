import Arrowdown from '@/components/icons/arrowdown'
import Button from '@/components/ui/Button'
import Search_Input from '@/components/ui/Search'
import React, { memo } from 'react'

const Selector = () => {
  return (
     <ul className="flex flex-col md:flex-row md:justify-between gap-6 w-full">
                        <li><Search_Input showShortcut={false}  /></li>
                        <ul className="flex flex-col md:flex-row gap-3">
                          <li><Button label="Created Date" rightIcon={<Arrowdown />} variant="secondary" className='!m-0'/></li>
                          <li><Button label="Add New Category"  variant="secondary" className='!mt-0'/></li>
                        </ul>
                      </ul>
  )
}

export default memo(Selector)
