import React, { useState } from 'react'
import { Tab, TabList } from 'react-tabs'

function AdminTabList({activeTab}) {
    // const [activeTab, setActiveTab] = useState(0);

  return (
               <TabList
                 className={`flex flex-wrap justify-center md:gap-1 gap-1 w-full bg-white`}
               >
                 <Tab>
                   <button
                     type="button"
                     className={`${
                       activeTab == 0 ? "bg-black text-white" : ""
                     } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
                   >
                     Overview
                   </button>
                 </Tab>
                 <Tab>
                   <button
                     type="button"
                     className={`${
                       activeTab == 1 ? "bg-black text-white" : ""
                     } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
                   >
                     Students
                   </button>
                 </Tab>
   
                 <Tab>
                   <button
                     type="button"
                     className={`${
                       activeTab == 2 ? "bg-black text-white" : ""
                     } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
                   >
                     Teachers
                   </button>
                 </Tab>
   
                 <Tab>
                   <button
                     type="button"
                     className={`${
                       activeTab == 3 ? "bg-black text-white" : ""
                     } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
                   >
                     Campuses
                   </button>
                 </Tab>
                 <Tab>
                   <button
                     type="button"
                     className={`${
                       activeTab == 4 ? "bg-black text-white" : ""
                     } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
                   >
                     Settings
                   </button>
                 </Tab>
               </TabList>
  )
}

export default AdminTabList