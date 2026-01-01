import Arrowdown from '@/components/icons/arrowdown'
import Plus from '@/components/icons/Plus'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import Chip from '@/components/ui/Chip'
import Examrow from '@/components/ui/Examrow'
import Pagination from '@/components/ui/Pagination'
import Search_Input from '@/components/ui/Search'
import TableRow from '@/components/ui/TableRow'
import { UploadIcon } from 'lucide-react'
import React, { useState } from 'react'
import Add_Certificate from './Add_Certificate'
import DATA from './DATA.json';
import Header from './Header/Header'
import CertTable from './Table/CertTable'
import TableHeader from './Table/TableHeader'
import Table from './Table/Table'
import { useSelector } from 'react-redux'
import { RootState } from '@/components/store'
const Certificates = () => {
  const showCert = useSelector((state:RootState)=>state.certificate.showAddCertificate)
   
  return (
    <>
     {showCert && <div className="absolute h-full w-full z-100 bg-black/50 top-0 left-0">
          <div className="h-full w-full relative">
              <Add_Certificate  />
          </div>
        </div>}
     <div className="bg-[var(--color-Background-bg-secondary)] p-6">
         <Header  />
          <Table/>
     </div>
    </>
  )
}

export default Certificates
