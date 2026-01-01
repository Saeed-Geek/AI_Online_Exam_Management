import Arrowleft from '@/components/icons/Arrowleft'
import Arrowup from '@/components/icons/Arrowup'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import MessageField from '@/components/ui/MessageField'
import Switch from '@/components/ui/Switch'
import React from 'react'
import Image from 'next/image'
import Documentpaper from '@/components/icons/Documentpaper'
import Documentstroke from '@/components/icons/Documentstroke'
import DocumentStrokeTwo from '@/components/icons/DocumentStrokeTwo'
import DocumentGrid from '@/components/icons/DocumentGrid'
import StartR from './BI/StartR'
import Upload from './BI/Upload'
import BIHeader from './Header/BIHeader'
import BatchI from './BI/BatchI'
const Batch_import = () => {
  return (
    <main>
       <div className="bottom p-6 flex flex-col gap-6 min-h-screen bg-[var(--color-Background-bg-secondary)] ">
        <BIHeader />
              <BatchI />  
           </div>
            
  </main>
  )
}

export default Batch_import