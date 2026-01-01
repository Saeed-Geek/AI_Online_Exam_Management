import React from 'react'
import Chip from './Chip'
import Bold from '../icons/Bold'
import Smallbutton from './Smallbutton'
import LeftText from '../icons/LeftText'
import CenterText from '../icons/CenterText'
import RightText from '../icons/RightText'
import ItalicText from '../icons/ItalicText'
import UnderlineText from '../icons/UnderlineText'
import Strikethrough from '../icons/Strikethrough'
import Numberedlist from '../icons/Numberedlist'
import BulletList from '../icons/BulletList'
import GridText from '../icons/GridText'
import AdjustLink from '../icons/AdjustLink'
import AdjustLinkHi from '../icons/AdjustLinkHi'
import TypeText from '../icons/TypeText'
import CodeText from '../icons/CodeText'

const MessageAdjust = ({ label = "",value="" }) => {
  return (
    <div className="flex flex-col gap-3 w-full">

      {/* Custom Label */}
      <label className="text-[var(--color-Text-primary)] text-lg font-semibold font-['Host_Grotesk']">
        {label}
      </label>

      <div className="border border-[var(--color-Border-border-primary)] rounded-xl overflow-hidden bg-[var(--color-Background-bg-secondary)]">

        <div className="flex items-center gap-1 border-b border-[var(--color-Border-border-primary)] bg-[var(--color-Background-bg-secondary)] p-2">
          
          <ul className="flex items-center gap-1">
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<Bold   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<LeftText   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<CenterText   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<RightText   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<ItalicText   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<UnderlineText   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<Strikethrough   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<Numberedlist   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<BulletList   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<GridText   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<AdjustLink   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<AdjustLinkHi   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<TypeText   />}  />
            </li>
            <li>
                <Smallbutton variant='secondary' className='!bg-none !border-none' icon={<CodeText   />}  />
            </li>
          </ul>
        

          

        

        </div>

        <textarea
          className="w-full p-3 bg-[var(--color-Background-bg-secondary)] placeholder:text-[var(--color-Text-primary)] h-40 resize-none focus:outline-none"
          placeholder="Type your question here..."
          value={value}
        ></textarea>
      </div>
    </div>
  )
}

export default MessageAdjust
