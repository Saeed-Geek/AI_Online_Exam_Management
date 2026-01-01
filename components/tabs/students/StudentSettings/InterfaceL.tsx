import SelectField from '@/components/ui/SelectField'
import Switch from '@/components/ui/Switch'
import React from 'react'

const InterfaceL = () => {
  return (
        <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <h1 className='text-[var(--color-Text-primary)] large-medium'>Interface language</h1>
                    <p className='small-regular text-[var(--color-Text-secondary)]'>Select the checboxes to decide what block to dispay in the student dashboard.</p>
                </div>
                    <SelectField label='Student Language' options={['English','Germany']} />                
                    <h1 className='medium-regular flex items-center gap-2 text-[var(--color-Text-secondary)]'><Switch />Allow students to switch languages</h1>
              </div>
  )
}

export default InterfaceL