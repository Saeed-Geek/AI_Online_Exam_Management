import React, { useState } from 'react'
import Avatar from '@/components/icons/Avatar'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import MessageField from '@/components/ui/MessageField'
import Radio from '@/components/ui/Radio'
import Radiobullet from '@/components/ui/RadioBullet'
export default function Gen_Info()  {
 
    const statistics = [{stat:'Tabor Study created:',n:5},{stat:'Tabor Study completed in the last 30 days:',n:0},{stat:'Tabor Study completed in total:',n:0},{stat:'training Tabor Study completed in the last 30 days:',n:0}]
     const [form, setForm] = useState({
    username: "tahsankhan380@gmail.com",
    plan: "Max (Trial)",
    trialExpiry: "Jan 25, 2025 - 04:54 AM",
    trialDaysLeft: "16 days",
    resultsUsed: "0 / 15"
  });
    const updateField = (key: string, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Updated form:", form);

    alert("Changes saved (connect backend here)");
  };
    return (
      <div className="profile_settings rounded-lg bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] mt-[24px] rounded-lg flex flex-col gap-6 md:mt-0">
              <h1 className='heading-h5 p-4 border-b border-[var(--color-Border-border-primary)] text-[var(--color-Text-primary)]'>General Information</h1>
              <div className="profile flex flex-col gap-6 px-4 pb-6">
                <h1 className='large-bold text-[var(--color-Text-primary)] '>Your Account</h1>
          
                <div className="form flex flex-col gap-6" >
                <form action="" className='flex flex-col gap-6' onSubmit={handleSubmit}>
                <div className="us_info flex flex-col gap-4">
                    <InputField type='text' label='User name' value={form.username}
  onChange={(e) => updateField("username", e.target.value)} className='medium-regular text-[var(--color-Text-secondary)]' />
                <InputField type='text' label='Plan' value={form.plan}
  onChange={(e) => updateField("plan", e.target.value)} className='medium-regular text-[var(--color-Text-secondary)]' />
                </div>
                <hr className=' border-t border-[var(--color-Border-border-primary)]'/>
                <div className="trial flex flex-col gap-4">
                <div className="lg:grid lg:grid-cols-[1fr_149px] lg:items-end lg:justify-between lg:gap-4 ">
                  <InputField type='text' label='Trial expiry date' placeholder='Jan 25, 2025 - 04:54 AM' className='medium-regular text-[var(--color-Text-secondary)] ' value={form.trialExpiry}
                onChange={(e) => updateField("trialExpiry", e.target.value)}/> 
                <div className="lg:w-[149px]">
                  <Button label='Renew' variant='primary' className='!mt-4 !py-2 lg:!m-0'  onClick={() => alert("Renew clicked")}/>
                </div>
                </div>
                <InputField type='text' label='Trial days left' placeholder='16 day' className='medium-regular text-[var(--color-Text-secondary)]' value={form.trialDaysLeft}  onChange={(e) => updateField("trialDaysLeft", e.target.value)}
 /> 
                <InputField type='text' label='Results limit used' placeholder='0 /15' className='medium-regular text-[var(--color-Text-secondary)]'  value={form.resultsUsed}
              onChange={(e) => updateField("resultsUsed", e.target.value)} /> 
                </div>
                <p className='large-regular text-[var(--color-Text-secondary)]'>All trial subscriptions limit the number of collected results.</p>
                <Button label='Upgrade' variant='primary' className='!mt-[0px]'/>
                </form>
                                
                                
                <hr className=' border-t border-[var(--color-Border-border-primary)]'/>

                <div className="statistics flex flex-col gap-4">
                    <h1 className='large-bold text-[var(--color-Text-primary)]'>Statistics</h1>
                
                    <ul className='flex flex-col gap-3'>
                    {statistics.map((statistic, index) => (
                        <li key={index} className='flex items-center gap-2'><Radiobullet /> <h1 className='medium-regular text-[var(--color-Text-secondary)]'>{statistic.stat}  <span className='medium-bold text-[var(--color-Text-primary)]'>{statistic.n}</span></h1></li>
                    ))}
                    </ul>
                </div>
              </div>
              </div>
              
            </div>
  )
}

