import React from 'react'
import Smallbutton from './Smallbutton'
import Dot from '../icons/Dot'
import Image from 'next/image'
const AnalsTable = () => {
  return (<>
    <div className="top border-b border-[var(--color-Border-border-primary)] p-4 bg-[var(--color-Background-bg-primary)]">
                          <ul className='flex justify-between items-center'>
                            
                            <li><h1  className='medium-medium text-[var(--color-Text-primary)]'>Analysis of prize quizzes</h1></li>
                            <li>
                              <h1 className='flex items-center gap-2 medium-medium'>
                                <Smallbutton variant='secondary' icon={<Dot />} />
                              </h1>
                            </li>
                          </ul>
                        </div>
                  <div className="flex flex-col   px-4 pt-4">
  <table className="w-full table-auto border-collapse">
    <thead>
      <tr className="text-[var(--color-Text-secondary)] small-regular text-sm font-normal font-['Host_Grotesk'] leading-4">
        <th className="w-32 text-left py-2 text-[var(--color-Text-secondary)]">Title of prize quiz</th>
        <th className="w-28  py-2 text-center text-[var(--color-Text-secondary)]">Taken Times</th>
        <th className="text-left py-2 text-[var(--color-Text-secondary)]">Pass Rate</th>
      </tr>
    </thead>

    <tbody className="text-[var(--color-Text-primary)] text-sm font-medium font-['Host_Grotesk'] leading-4">
      <tr className="border-t border-[var(--color-Border-border-primary)] text-center">
        <td className="py-3 flex items-center gap-4">
          <div className="w-9 h-9  bg-[var(--color-Background-bg-secondary)] rounded-md shadow-[inset_0px_-3px_2px_0px_rgba(235,238,242,1)] outline outline-1 outline-[var(--color-Border-border-primary)] flex justify-center items-center overflow-hidden">
          
            <Image src="/images/an_3.png" width={24} height={24} alt='' />
          </div>
          Exam Sphere
        </td>
        <td className="py-3 text-center">Jan 27, 2025</td>
        <td className="py-3 text-center w-16">46%</td>
      </tr>

      <tr className="border-t border-[var(--color-Border-border-primary)]">
        <td className="py-3 flex items-center gap-4">
           <div className="w-9 h-9  bg-[var(--color-Background-bg-secondary)] rounded-md shadow-[inset_0px_-3px_2px_0px_rgba(235,238,242,1)] outline outline-1 outline-[var(--color-Border-border-primary)] flex justify-center items-center overflow-hidden">
            <Image src="/images/an_2.png" width={24} height={24} alt='' />
          </div>
          Test Trek
        </td>
        <td className="py-3 text-center">Jan 27, 2025</td>
        <td className="py-3 text-center w-16">53%</td>
      </tr>

      <tr className="border-t border-[var(--color-Border-border-primary)]">
        <td className="py-3 flex items-center gap-4">
           <div className="w-9 h-9  bg-[var(--color-Background-bg-secondary)] rounded-md shadow-[inset_0px_-3px_2px_0px_rgba(235,238,242,1)] outline outline-1 outline-[var(--color-Border-border-primary)] flex justify-center items-center overflow-hidden">
          
            <Image src="/images/an_1.png" width={24} height={24} alt='' />
          </div>
          Eval Ease
        </td>
        <td className="py-3 text-center">Jan 27, 2025</td>
        <td className="py-3 text-center w-16">72%</td>
      </tr>
      <tr className="border-t border-[var(--color-Border-border-primary)]">
       
      </tr>

    </tbody>
  </table>
</div>

  </>
  )
}

export default AnalsTable
