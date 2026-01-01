import Documentstroke from '@/components/icons/Documentstroke'
import DocumentStrokeTwo from '@/components/icons/DocumentStrokeTwo'
import Tagstroke from '@/components/icons/Tagstroke'
import { courseAction } from '@/components/store'
import Button from '@/components/ui/Button'
import { UploadIcon } from 'lucide-react'
import React, { memo } from 'react'
import { useDispatch } from 'react-redux'

const QHeader = () => {
  const dispatch = useDispatch();

  return (
    <main className="min-w-0 flex-1 pb-6 ">
            <div className="top flex flex-col gap-6 md:gap-none  md:flex-row md:justify-between md:items-center">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>All questions</h1>
                <ul className="flex flex-col md:flex-row md:items-center gap-4 md:gap-3 ">
                    <li><Button variant='secondary' className='!mt-0'  label='Question Tags' leftIcon={<Tagstroke />}  /></li>
                    <li><Button variant='secondary' className='!mt-0'  label='Canddidates report errors' leftIcon={<Documentstroke />} /></li>
                    <li><Button variant='secondary' className='!mt-0'  label='Check duplication' leftIcon={<DocumentStrokeTwo />} /></li>
                    <li><Button variant='primary' className='!mt-0'  label='Add New Question' leftIcon={<UploadIcon />} onClick={()=>dispatch(courseAction.toggle({val:true}))} /></li>
                </ul>
            </div>
          </main >
  )
}

export default memo(QHeader)
