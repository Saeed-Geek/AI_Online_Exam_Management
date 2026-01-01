import Bgpattern from '@/components/icons/Bgpattern';
import Ex from '@/components/icons/Ex';
import IllustrationsSmall from '@/components/icons/IllustrationsSmall';
import IllustrationSmall from '@/components/icons/IllustrationsSmall';
import Squarepattern from '@/components/icons/Squarepattern';
import Button from '@/components/ui/Button';
import Search_Input from '@/components/ui/Search';
import React from 'react'
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { certificateAction, courseAction, RootState } from '@/components/store';
const Add_Certificate = () => {
  const showCert = useSelector((state:RootState)=>state.certificate.showAddCertificate);
  const dispatch = useDispatch();
  return (<>
    {showCert && <div className="overflow-x-auto  px-4   absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      {/* inner content that is as wide as its children; border on this element */}
      <div className="inline-block w-max min-w-full bg-[var(--color-Background-bg-secondary)] rounded-2xl border border-[var(--color-Border-border-primary)] overflow-hidden">
        {/* Header */}
        <div className="w-full p-6 border-b border-[var(--color-Border-border-primary)]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-[var(--color-Text-primary)]">
              Select template
            </h2>

            <div className="flex items-center gap-3 cursor-pointer"  onClick={()=>dispatch(certificateAction.toggle({val:false}))}>
              <Ex />
            </div>
          </div>
        </div>

       <div className="w-full bg-[var(--color-Background-bg-secondary)]  p-6">
  <ul className="inline-flex items-center  w-full border-b pt-[13px] border-[var(--color-Border-border-primary)]">

    <li className="relative  h-5 flex justify-center items-center gap-1.5 px-3 pb-[20px] border-b-2 border-[#804EEC]">
      <span className="text-sm font-medium text-[#804EEC] leading-4">
        Public template
      </span>

    </li>
    

    <li className="h-5 flex justify-center items-center gap-1.5 px-3 pb-[20px]">
      <span className="text-sm font-medium text-[var(--color-Text-secondary)] leading-4">
        Custom template
      </span>
      
    </li>

  </ul>
          <div className="py-6">
          <div className="flex gap-4 items-start">
            
              <article
                
                className="w-[266px] p-2 pb-[40px] bg-white rounded-2xl  flex-shrink-0"
                
              >
                <div className="rounded-xl overflow-hidden h-[169px] flex items-center justify-center bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] ">
                <div className="h-[151px] w-[149px]  relative">
                         <div className="bg w-full h-full  relative overflow-hidden">
                <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-20  ">
                    <IllustrationsSmall />
                </div>            
                <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10">
                    <Bgpattern />
                </div>
            
                </div>
                </div>
                </div>

                <h3 className="mt-4 large-bold text-[var(--color-Text-primary)] text-center">
                  Add New Certificate
                </h3>
              </article>
               <article
                
                className="w-[266px] p-2  bg-white rounded-2xl  flex-shrink-0"
                
              >
                <div className="rounded-xl overflow-hidden flex justify-center bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] ">
                <div className=" w-[250px]  relative">
                         <div className="bg w-full h-full  relative overflow-hidden">
            
                <Image src="/images/image_3408.svg" width={412} height={145} alt="" />
            
                </div>
                </div>
                </div>

                <h3 className="mt-4 large-bold text-[var(--color-Text-primary)] text-center">
Qualification Certificate                </h3>
              </article>
                           <article
                
                className="w-[266px] p-2  bg-white rounded-2xl  flex-shrink-0"
                
              >
                <div className="rounded-xl overflow-hidden flex justify-center bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] ">
                <div className=" w-[250px]  relative">
                         <div className="bg w-full h-full  relative overflow-hidden">
            
                <Image src="/images/image_3409.svg" width={412} height={145} alt="" />
            
                </div>
                </div>
                </div>

                <h3 className="mt-4 large-bold text-[var(--color-Text-primary)] text-center">
Certificate of Education Examination             </h3>
              </article>
          </div>
        </div>
</div>
        <div className="w-full p-6 bg-[var(--color-Background-bg-secondary)] rounded-bl-2xl rounded-br-2xl shadow-[0px_5px_40px_0px_rgba(0,0,0,0.10)]">
          <div className="flex justify-end">
            <ul className="flex gap-3">
              <li className='min-w-[132px]'><Button variant='secondary' label='Cancel' onClick={()=>dispatch(certificateAction.toggle({val:false}))}/>
</li>
    <li className='min-w-[132px]'>              <Button  variant='primary' label='Select' onClick={()=>dispatch(courseAction.toggle({val:true}))} />
</li>
            </ul>
          </div>
        </div>
      </div>
    </div>}
  </>);
}

export default Add_Certificate
