import React from 'react'
import Image from 'next/image'
const Upload = () => {
  return (
    <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
                <h1 className='text-[var(--color-Text-primary)] large-medium'>Login page backgroumd image</h1>
                <p className='small-regular text-[var(--color-Text-secondary)]'>The background image will also be applied to the interfaces of candidate login, sub-admin login, certificate query and score.</p>
            </div>
                <div className="flex flex-col gap-6">
                            <div className="border border-[var(--color-Border-border-focused)] border-dashed bg-[var(--color-Background-bg-primary)] rounded-2xl flex flex-col items-center justify-center gap-6 p-6 ">
                                <Image src="/images/img_upload.png" alt="cover"  width={60} height={49}/>
                              <div className="flex flex-col items-center gap-3 text-center">
                                                  <p className='medium-medium text-[var(--color-Text-primary)]'>Click or Drop your picture here, or <span className='text-[#804EEC]' >Browse</span></p>
                              <p className='small-regular text-[var(--color-Text-secondary)]'>Recommended image size: 1080 x 780 pixels Accepted image formats: JPG, PNG.</p>
                             
                              </div>               
                            </div>
                          </div>
          </div>
  )
}

export default Upload