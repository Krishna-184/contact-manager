import { Pencil, Trash2 } from 'lucide-react'
import React from 'react'

const ContactCard = ({contact,deleteContact,editContact}) => {

    

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-3 transition hover:bg-slate-50">
        <div className="flex min-w-0 items-center gap-3">
        {/* Avatar */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-800">
            {contact.name
            .split(" ")
            .map((word) => word[0])
            .join("")}
        </div>

        {/* Name */}
        <h4 className="truncate text-sm font-medium text-slate-800">
            {contact.name}
        </h4>
        </div>

        {/* Phone and Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <span className="hidden text-xs text-slate-600 sm:block">
            {contact.phone}
        </span>

        <button onClick={()=>editContact(contact)} className="text-slate-500 transition hover:text-blue-700">
            <Pencil size={15} />
        </button>

        <button onClick={()=>deleteContact(contact.id)} className="text-slate-500 transition hover:text-red-600">
            <Trash2 size={15} />
        </button>
        </div>
    </div>
  )
}

export default ContactCard
