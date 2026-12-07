
import React, { useEffect, useState } from "react";

import ContactForm from "./components/ContactForm";
import { nanoid } from "nanoid";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ContactList from "./components/ContactList";





const ContactManager = () => {
    

    const [formToggle, setFormToggle] = useState(false)
    const [contacts, setContacts] = useState(
      JSON.parse(localStorage.getItem("contact")) || []
    )
    
    const [editData, setEditData] = useState(null)
    const [searchData, setSearchData] = useState(null)
    


    const addContact = (data) => {

      if (editData){
        const upadated = contacts.map((val)=>{
          return val.id === editData.id ? {...contacts,...data}:val
        })
        setContacts(upadated)
        localStorage.setItem('contact',JSON.stringify(upadated))
      }else{
        const newContact = {
            id:nanoid(),
            ...data
        }
        const arr=[...contacts, newContact].sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: "base" }))
      setContacts(arr);
    localStorage.setItem('contact',JSON.stringify(arr))
      }
    }

    const deleteContact=(id)=>{
      const upadated=contacts.filter((contact)=>{
        return contact.id!==id
      })
      setContacts(upadated)
      localStorage.setItem('contact',JSON.stringify(upadated))
    }


    const editContact = (data) => {

      setEditData(data)
      setFormToggle(true)

    }

    const searchContact = () => {
      
      const filterData = contacts.filter((val)=>{
        return val.name.toLowerCase().includes(searchData.toLowerCase())
      })
      
      console.log('search contact is running=>',filterData);
      
      setContacts(filterData)
      
      
    }
    useEffect(()=>{
      if(!searchData){
        return
      }
      let Timeout=setTimeout(() => {
        searchContact()
      }, 700);
      return ()=> clearTimeout(Timeout)
    },[searchData])
    

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <Navbar setFormToggle={setFormToggle} />

        {/* Main Layout */}
        <div className="flex gap-4">

          {/* Alphabet Sidebar */}
          <Sidebar/>

          {/* Contact Content */}
          <ContactList formToggle={formToggle} setSearchData={setSearchData} searchContact={searchContact} setFormToggle={setFormToggle} contacts={contacts} addContact={addContact} deleteContact={deleteContact} editContact={editContact} editData={editData} />
          
        </div>
      </div>
    </div>
  );
};

export default ContactManager;
 