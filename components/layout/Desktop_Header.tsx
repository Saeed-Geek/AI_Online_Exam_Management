import React from 'react'
import Smallbutton from '../ui/Smallbutton'
import Bell from '../icons/Bell'
import Inbox from '../icons/Inbox'
import Button from '../ui/Button'
import Profileplus from '../icons/Profileplus'
const Desktop_Header = () => {
  return (
     <div className='hidden md:flex  justify-between bg-[var(--color-Background-bg-secondary)] items-center px-6 py-4 border-b border-[var(--color-Border-border-primary)] w-full'>
      <div className="l">
            <h1 className='large-semi-bold text-[var(--color-Text-primary)]'>Good Mornings, Tahsan</h1>
            <p className='x-small-regular text-[var(--color-Text-secondary)]'>Exam Date: 29 Jan, 2025</p>
      </div>
      <div className="flex  justify-end w-[389px]">
      
      <div className="flex items-center justify-center gap-5">
          <Smallbutton variant='secondary' icon={<Inbox  />} />
        <Smallbutton variant='secondary' icon={<Bell  />} />
                <hr className=' h-[23px] border-l border-[var(--color-Border-border-secondary)]'/>
<div className="inline-flex items-center relative">
  {/* Avatar 1 */}
  <div className="w-7 h-7 p-[3px] bg-[var(--color-Background-bg-secondary)] rounded-full inline-flex items-center justify-center z-30">
    <img
      className="w-full h-full rounded-full object-cover"
      src="http://localhost:3000/images/avat_1.png"
      alt="Avatar 1"
    />
  </div>

  {/* Avatar 2 */}
  <div className="w-7 h-7 p-[3px] bg-[var(--color-Background-bg-secondary)] rounded-full inline-flex items-center justify-center -ml-2 z-40">
    <img
      className="w-full h-full rounded-full object-cover"
      src="http://localhost:3000/images/avat_2.png"
      alt="Avatar 2"
    />
  </div>

  {/* Avatar 3 */}
  <div className="w-7 h-7 p-[3px] bg-[var(--color-Background-bg-secondary)] rounded-full inline-flex items-center justify-center -ml-2 z-50">
    <img
      className="w-full h-full rounded-full object-cover"
      src="http://localhost:3000/images/avat_3.png"
      alt="Avatar 3"
    />
  </div>

  {/* "10+" Badge */}
  <div className="w-7 h-7 p-[3px] bg-[var(--color-Background-bg-secondary)] rounded-full inline-flex items-center justify-center -ml-2 z-60">
    <div className="w-5 h-5 bg-[var(--color-Background-bg-primary-hover)] rounded-full flex items-center justify-center">
      <span className="text-[10px] font-semibold font-['Host_Grotesk'] text-[var(--color-Text-primary)] leading-4">
        10+
      </span>
    </div>
  </div>
</div>


        <Smallbutton  label='Invite Students' icon={<Profileplus />} variant='secondary' className='!m-0 !w-[148px] !px-3 !py-2 flex gap-2 '/>
      </div>
      </div>
    </div>
  )
}

export default Desktop_Header
