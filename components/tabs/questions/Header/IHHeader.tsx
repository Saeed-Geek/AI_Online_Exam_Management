import DocumentFill from '@/components/icons/DocumentFill'
import GridFill from '@/components/icons/GridFill'
import CardImpact from '@/components/ui/CardImpact'
import Receipt_bill from '@/components/ui/Receipt_bill'
import React, { memo } from 'react'

const IHHeader = () => {
  return (
      <main className="min-w-0 flex-1 pb-6 ">
            <div className="top flex flex-col gap-4 ">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Impact History</h1>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
                    <li><CardImpact number={20}  label='Questions' bgColor='bg-[var(--color-Background-bg-secondary-hover)]' icon={<Receipt_bill />}  borderColor='border-[var(--color-Border-border-focused)]' /></li>
                    <li><CardImpact number={20} label='Used Questions' bgColor='bg-[var(--color-Badge-orange-shade)]' icon={<DocumentFill />}  borderColor='border border-[var(--color-Badge-orange-border)]' /></li>
                    <li><CardImpact number={2} label='Categories' bgColor='bg-[var(--color-Badge-success-shade)]' icon={<GridFill />}  borderColor='border border-[var(--color-Badge-success-border)]' /></li>
                </ul>
                <p className='large-regular text-[var(--color-Text-secondary)]'>Total 08 import records, 06 questions</p>
            </div>
        </main >
  )
}

export default memo(IHHeader)