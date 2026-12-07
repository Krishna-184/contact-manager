import { UserPlus } from 'lucide-react'
import React from 'react'

const Navbar = ({setFormToggle}) => {
  return (
    <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Contacts
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              12 personal contacts
            </p>
          </div>

          <button onClick={()=>setFormToggle(true)} className="flex items-center gap-2 rounded-full bg-blue-800 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-900">
            <UserPlus size={16} />
            Add contact
          </button>
        </div>
  )
}

export default Navbar
