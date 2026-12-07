import { Search } from 'lucide-react'
import React, { useState } from 'react'

const Searchbar = ({searchContact,setSearchData}) => {

  

  const handleSearch = (e) =>{

     setSearchData(e.target.value)


  }

  return (
    <div className="relative mb-4">
        <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
        onChange={handleSearch}
            type="text"
            placeholder="Search by name or mobile number..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400"
            />
    </div>
  )
}

export default Searchbar
