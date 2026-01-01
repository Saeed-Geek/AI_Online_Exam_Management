import Button from '@/components/ui/Button'
import React, { memo } from 'react'
import Image from 'next/image'
import Documentpaper from '@/components/icons/Documentpaper'
import DocumentStrokeTwo from '@/components/icons/DocumentStrokeTwo'
import DocumentGrid from '@/components/icons/DocumentGrid'
const Upload = () => {
  return (
     <div className="flex flex-col gap-6 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)]  rounded-2xl h-[665px] ">
                 <div className="  flex flex-col gap-6 border-b-1 border-[var(--color-Border-border-primary)] p-4">
                    <h1 className='large-medium text-[var(--color-Text-primary)]'>Method 2: Upload questions via a file</h1>
                       </div>
                       <div className="flex flex-col gap-6 px-4">
              <div className="flex flex-col gap-6">
                <div className="border border-[var(--color-Border-border-focused)] border-dashed bg-[var(--color-Background-bg-primary)] rounded-2xl flex flex-col items-center justify-center gap-6 p-6 ">
                    <Image src="/images/batchupload.png" alt="cover"  width={79} height={79}/>
                  <div className="flex flex-col items-center gap-3 text-center">
                                      <p className='medium-medium text-[var(--color-Text-primary)]'>Drag & drop file here or select a file to uploard questions in bulk</p>
                  <p className='small-regular text-[var(--color-Text-secondary)]'>Supports Word (docx)Excel(xlsx)files, and Word file can be imported with pictures, audio /video, formulas,ect.</p>
                  <div className="w-[192px]">
                    <Button variant='primary' label='Upload file' className='!mt-0' />
                  </div>
                  </div>               
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <p className='medium-medium text-[var(--color-Text-secondary)]'>Don’t know how to edit test question file?</p>
                <ul className="flex flex-wrap gap-4">
                    <li><h1 className='flex items-center gap-2 medium-regular text-[var(--color-Text-secondary)] '><Documentpaper /> Download Word template</h1></li>
                    <li><h1 className='flex items-center gap-2 medium-regular text-[var(--color-Text-secondary)]'><DocumentStrokeTwo /> Download Word template</h1></li>
                    <li><h1 className='flex items-center gap-2 medium-regular text-[var(--color-Text-secondary)]'><DocumentGrid /> Download instructions</h1></li>

                </ul>
              </div>
            </div>
              </div>
  )
}

export default memo(Upload)