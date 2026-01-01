import React from 'react'
import Button from './Button'
import Smallbutton from './Smallbutton'
import VerticalDot from '../icons/VerticalDot';
import BarsGreen from '../icons/BarsGreen';
interface SignupformProps {
    icon: React.ReactNode;
    title: string;
    desc:string;
    graphic?:React.ReactNode;
}
const Signupform = ({icon,title,desc,graphic}:SignupformProps) => {
  return (<>
    <div className="flex flex-col gap-[34px]">
      <div className='flex flex-col gap-3'>
      <ul className='flex justify-between items-start'>
        <li><Smallbutton icon={icon} variant='secondary' className='!mt-0' /></li>
        <li><VerticalDot /></li>
      </ul>
      <div className="flex flex-col gap-[5px]">
        <h1 className='large-bold text-[var(--color-Text-primary)]' >{title}</h1>
        <p className='x-small-regular text-[var(--color-Text-secondary)]'>{desc}</p>
      </div>
    </div>
    <div className="">
      {graphic}
    </div>
    </div>
    </>
  )
}

export default Signupform
