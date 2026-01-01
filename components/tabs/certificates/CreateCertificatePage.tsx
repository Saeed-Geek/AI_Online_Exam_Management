import React from 'react'
import Add_New_Certificate from './Add_New_Certificate'
import CertificateNavbar from './CertificateNavbar'

const CreateCertificatePage = () => {
  return (
    <main className='md:absolute md:top-0 md:left-0 h-full w-full z-100'>

      <CertificateNavbar  />

      <div className=" bg-[var(--color-Background-bg-primary)] ">
        <Add_New_Certificate />
      </div>

    </main>  
  )
}

export default CreateCertificatePage
