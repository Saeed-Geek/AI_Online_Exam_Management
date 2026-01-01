import Arrowdown from '@/components/icons/arrowdown'
import Plus from '@/components/icons/Plus'
import Squarepattern from '@/components/icons/Squarepattern'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Search_Input from '@/components/ui/Search'
import React, { useState } from 'react'
import Image from 'next/image'
import Calendarcourse from '@/components/icons/Calendarcourse'
import Arrowleft from '@/components/icons/Arrowleft'
import Header from './Header/Header'
import Selector from './Table/Selector'
import Cards from './Cards/Cards'
const All_Exams = () => {
    
  return (
    <div className="bottom p-6 flex flex-col gap-6 bg-[var(--color-Background-bg-secondary)]">
               <Header />
                <Selector />
                <Cards />             
    </div>
  )
}

export default All_Exams