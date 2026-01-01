import Left from '@/components/icons/Left';
import SmallCross from '@/components/icons/SmallCross';
import TypeTwoText from '@/components/icons/TypeTwoText';
import Smallbutton from '@/components/ui/Smallbutton';
import GridInterface from '@/components/icons/GridInterface'
import Im from '@/components/icons/Image'
import CodeText from '@/components/icons/CodeText'
import TypeText from '@/components/icons/TypeText'

import Arrowleft from '@/components/icons/Arrowleft'

import Cross from '@/components/icons/Cross'
import ChangeLa from '@/components/icons/changeLayout'
import React from 'react'
import { useDispatch } from 'react-redux';
import { courseAction } from '@/components/store';

const CertificateNavbar = () => {
  const dispatch = useDispatch();
  return (
      <div className="bg-[var(--color-Background-bg-secondary)]  border-b border-[var(--color-Border-border-primary)] p-4 flex justify-between items-center gap-6">
                  <div className="flex items-center gap-6">
                      <h1 className='large-medium text-[var(--color-Text-primary)]'>Add New Certificate</h1>
                  </div>
                  <ul className='flex items-center gap-6'>
                      <li className='flex flex-col items-center gap-2'>
                          <Smallbutton variant='secondary' icon={<ChangeLa />} />
                          <h1 className='text-[var(--color-Text-secondary)] small-medium'>Change layout</h1>
                      </li>
                        <li className='flex flex-col items-center gap-2' >
                          <Smallbutton variant='secondary' icon={<GridInterface />} />
                          <h1 className='text-[var(--color-Text-secondary)] small-medium'>Replace template</h1>
                      </li>
                        <li className='flex flex-col items-center gap-2'>
                          <Smallbutton variant='secondary' icon={<Im />} />
                          <h1 className='text-[var(--color-Text-secondary)] small-medium'>Add Image</h1>
                      </li>
                        <li className='flex flex-col items-center gap-2'>
                          <Smallbutton variant='secondary' icon={<TypeText />} />
                          <h1 className='text-[var(--color-Text-secondary)] small-medium'>Add Text</h1>
                      </li>
                        <li className='flex flex-col items-center gap-2'>
                          <Smallbutton variant='secondary' icon={<TypeTwoText />} />
                          <h1 className='text-[var(--color-Text-secondary)] small-medium'>Add Field</h1>
                      </li>
                  </ul>
                  <div className="">
                  <Smallbutton variant='secondary' icon={<SmallCross />} className='!rounded-full !bg-[var(--color-Background-bg-primary)]' onClick={()=>dispatch(courseAction.toggle({val:false}))} />
      
                  </div>
              </div>
  )
}

export default CertificateNavbar
