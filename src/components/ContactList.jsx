import React from 'react'
import {
  Search,
  Pencil,
  Trash2,
  Phone,
  X,
} from "lucide-react";
import Searchbar from './Searchbar';
import ContactCard from './ContactCard';
import ContactForm from './ContactForm';

const ContactList = ({formToggle,setSearchData,contacts,deleteContact,addContact,searchContact,setFormToggle,editContact,editData}) => {
  return (
    <main className="min-w-0 flex-1 rounded-2xl bg-white p-4 shadow-sm sm:p-6">

            {/* Search */}
            <Searchbar searchContact={searchContact} setSearchData={setSearchData}/>

            {/* New Contact Form */}
            {
                formToggle?<ContactForm addContact={addContact} setFormToggle={setFormToggle} editData={editData}  />:''
            }
            

            {/* Contact List */}
            <div className="space-y-5">
              {contacts.map((contact, index) => {
                const firstLetter = contact.name[0];
                const previousLetter =
                  index > 0 ? contacts[index - 1].name[0] : ""; 

                const showHeading = firstLetter !== previousLetter;

                return (
                  <div key={contact.name}>
                    {/* Alphabet Heading */}
                    {showHeading && (
                      <div className="mb-2 border-b border-slate-200 pb-1">
                        <h3 className="text-sm font-semibold text-blue-900">
                          {firstLetter}
                        </h3>
                      </div>
                    )}

                    {/* Contact Card */}
                    <ContactCard contact={contact} deleteContact={deleteContact} editContact={editContact} />
                  </div>
                );
              })}
            </div>

          </main>
  )
}

export default ContactList
