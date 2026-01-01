import Checkbox from '@/components/ui/Checbox'
import InputField from '@/components/ui/InputField'
import React from 'react'

const StudentSet = () => {
  return (
    <div className="flex flex-col gap-4">
               
                    <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Student Setting</h1>
                    <ul className='flex flex-col gap-3'>
                        <li className='text-[var(--color-Text-secondary)] small-regular flex gap-2'><Checkbox /><h1>Show student details</h1></li>
                        <li className='text-[var(--color-Text-secondary)] small-regular flex gap-2'><Checkbox /><h1>Sign in to get</h1></li>
                        <li>
                            <InputField label='Login Points' helperText='This is a Premium feature, please upgrade your account. Upgrade Now' error={true}  />
                        </li>
                        <li className='text-[var(--color-Text-secondary)] small-regular flex gap-2'><Checkbox /><h1>Not allow to change password</h1></li>
                        <li className='text-[var(--color-Text-secondary)] small-regular flex gap-2'><Checkbox /><h1>Custom forgot password reminder</h1></li>
    
                    </ul>
              </div>
  )
}

export default StudentSet
