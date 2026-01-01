import React, { useState } from 'react'
import Avatar from '@/components/icons/Avatar'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import MessageField from '@/components/ui/MessageField'
import Radio from '@/components/ui/Radio'
import Radiobullet from '@/components/ui/RadioBullet'
import SelectField from '@/components/ui/SelectField'
export default function Lang_region()  {
      const [country, setCountry] = useState<string>("Bangladesh");
    const [time, setTime] = useState<string>("(GMT =06:00) Dhaka");
    const [lang,setLang] = useState<string>("English");
  return (
    <div className="profile_settings rounded-lg bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] mt-[24px] rounded-lg flex flex-col gap-6 md:mt-0">
                      <h1 className='heading-h5 p-4 border-b border-[var(--color-Border-border-primary)] text-[var(--color-Text-primary)]'>Language and region</h1>
                      <div className="profile flex flex-col gap-6 px-4 pb-6">
                        <h1 className='large-bold text-[var(--color-Text-primary)] '>Your Region</h1>
                  
                        <div className="form flex flex-col gap-6" >
                        <form action="" className='flex flex-col gap-6'>
                       
                        <SelectField label="Country name"
        options={["Bangladesh", "India", "Pakistan", "Nepal", "Sri Lanka"]}
        value={country}
        onChange={setCountry} />
            <SelectField label="Time zone"
        options={["(GMT =06:00) Dhaka", "(GMT =10:00) Islamabad", "(GMT =11:00) Karachi", "(GMT =09:00) Nepal", "(GMT =07:00) Sri Lanka"]}
        value={time}
        onChange={setTime} />
         <SelectField label="Time zone"
        options={["English", "German", "Spanish","French","Italian"]}
        value={lang}
        onChange={setLang} />
    <hr className="border-t border-[var(--color-Border-border-primary)]"/>
                            
<div className="lg:w-[149px]">
                      <Button label='Save' variant='primary' className='!mt-[0px]'/>
</div>                      
                        </form>
                                        
     
                      </div>
                      </div>
                      
                    </div>
  )
}


