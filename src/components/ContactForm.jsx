import { Contact, Phone, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const ContactForm = ({setFormToggle,addContact,editData}) => {

  

    const [contact, setContact] = useState({
        name:'',
        phone:''
    })

    const handleSubmit = () => {

      if (!contact.name || !contact.phone){
        toast.error('Name and Phone Number is required..');
        return
        
      }else if (!contact.length <= 10){
        toast.error('10 digit are required... ')
        return
      }

      addContact(contact)
      setFormToggle(false)     
    }

    useEffect(()=>{
      if (editData){
        setContact({
          name:editData.name,
          phone:editData.phone
        })
      }
    },[editData])
    

  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <h2 className="mb-4 text-sm font-semibold text-slate-800">
                New contact
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">
                    Name
                  </label>
                  <input
                  required
                  value={contact.name}
                  onChange={(e)=>setContact({...contact,name:e.target.value})}
                    type="text"
                    placeholder="e.g. Elena Rostova"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">
                    Mobile number
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3">
                    <Phone size={14} className="text-slate-400" />
                    <span className="text-sm text-slate-500">+91</span>
                    <input
                    value={contact.phone}
                    onChange={(e)=>setContact({...contact,phone:e.target.value})}
                    type="tel"
                    required
                      placeholder="(415) 555-0194"
                      className="w-full py-2.5 text-sm outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="mt-4 flex justify-end gap-2">
                <button onClick={()=>setFormToggle(false)} className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100">
                  <X size={14} />
                  Cancel
                </button>

                <button onClick={handleSubmit} className="rounded-lg bg-blue-800 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-900">
                  {editData?'Edit':'Save contact'}
                </button>
              </div>
            </div>
  )
}

export default ContactForm
