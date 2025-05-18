import React, { useEffect, useRef, useState } from "react";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import PersonalDetails from "../../components/admin/PersonalDetails";
import { useUserContext } from "../../contexts/UserContext";
import Invoices from "../../components/Invoices";

function AdminProfile() {
  const { user } = useUserContext();
  const { ref, width, height } = useResizeObserver();

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative container" ref={ref}>
     <div className="pb-3 ">
          <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">
            /My Profile
          </span>
        </div>
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative`}
      >
        <div
          className={`flex flex-col justify-center p-5 rounded-t-4xl z-10 bg-white border-b border-b-gray-200`}
          
        >
          <TabList
            className={`flex flex-wrap justify-center gap-3 w-full bg-white`}
          >
            <Tab>
              <button
                type="button"
                className={`cursor-pointer inline-flex flex-col items-center rounded-full justify-center text-sm px-3 py-1 hover:bg-black hover:text-white group text-black ${
                    activeTab == 0 ? "bg-black text-white" : ""
                  } `}>
                Personal
              </button>
            </Tab>
            <Tab>
              <button
                type="button"
                className={`cursor-pointer inline-flex flex-col items-center rounded-full justify-center px-3 text-sm py-1 hover:bg-black hover:text-white group text-black ${
                  activeTab == 1 ? "bg-black text-white" : ""
                } `}
              >
                Billing
              </button>
            </Tab>
           </TabList>
        </div>
        {user && (
          <div className="mt-5">
            <TabPanel>
               <PersonalDetails user={user} />  
            </TabPanel>
            
            <TabPanel>
           <Invoices />
            </TabPanel>
          </div>
        )}
      </Tabs>
    </div>
  );
}

export default AdminProfile;
