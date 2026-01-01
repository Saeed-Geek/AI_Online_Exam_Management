import Arrowdown from '@/components/icons/arrowdown'
import Arrowleft from '@/components/icons/Arrowleft'
import Calendarcourse from '@/components/icons/Calendarcourse'
import PyramiSix from '@/components/icons/PyramiSix'
import Shapestar from '@/components/icons/Shapestar'
import Squarepattern from '@/components/icons/Squarepattern'
import TOEFLShape from '@/components/icons/TOEFLShape'
import XShape from '@/components/icons/XShape'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import Search_Input from '@/components/ui/Search'
import Smallbutton from '@/components/ui/Smallbutton'
import { Plus } from 'lucide-react'
import React, { useReducer } from 'react'
import LoaShap from '@/components/icons/loaShap'
import LoaX from '@/components/icons/LoaX'
import CourseHeader from './Header/CourseHeader'
import Selector from './Header/Selector'
import DATA from '@/components/tabs/courses/DATA.json'
import Card from './Cards/Card'
const Main = () => {

 

  return (
    
         <div className="bottom p-6 flex flex-col gap-6 bg-[var(--color-Background-bg-secondary)]">
                     <CourseHeader  />
                    <Selector />
              
                  <Card />
                    </div>
  )
}

export default Main
