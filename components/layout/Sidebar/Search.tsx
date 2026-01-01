import Search_Input from '@/components/ui/Search'
import React, { memo } from 'react'

const Search = () => {
  return (
    <div className="mb-5 hidden lg:block w-full">
            <Search_Input showShortcut={true} />
          </div>
  )
}

export default memo(Search)
