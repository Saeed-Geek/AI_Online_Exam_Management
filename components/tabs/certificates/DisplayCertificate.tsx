import React, { useState } from 'react'
import CreateCertificatePage from './CreateCertificatePage';
import Certificates from './Certificates';
import { useSelector } from 'react-redux';
import { RootState } from '@/components/store';

const DisplayCertificate = () => {
 
      const show = useSelector((state:RootState)=>state.course.show)
  return (
     <main>
      {!show ? ( <Certificates   /> ) : (<CreateCertificatePage  />)}
   </main>
  )
}

export default DisplayCertificate
