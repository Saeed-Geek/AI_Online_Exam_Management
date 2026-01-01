import Upload from '@/components/icons/Upload'
import Button from '@/components/ui/Button'
import React from 'react'
import UploadIcon from '@/components/icons/UploadIcon'
import InputField from '@/components/ui/InputField'
import Search_Input from '@/components/ui/Search'
import Arrowdown from '@/components/icons/arrowdown'
import Checkbox from '@/components/ui/Checbox'
import Delete from '@/components/icons/Delete'
import  Edit  from '@/components/icons/Edit'
import Eye from '@/components/icons/Eye'
import Smallbutton from '@/components/ui/Smallbutton'
import TableRow from '@/components/ui/TableRow'
import Pagination from '@/components/ui/Pagination'
import CORSDATA from '@/components/tabs/courses/CORDATA.json'
import CourseTable from './Table/CourseTable'
import TableHeader from './Table/TableHeader'
import Table from './Table/Table'
import Header from './Header/Header'
const Courseware = () => {
  
  return (
    <>
  <div className="bg-[var(--color-Background-bg-secondary)] p-6">
      <Header />
       <Table />
  </div>
        </>
  )
}

export default Courseware
