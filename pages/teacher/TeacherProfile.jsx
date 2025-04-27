import React, { useEffect, useRef, useState } from "react";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import PersonalDetails from "../../components/teacher/PersonalDetails";
import { UseUserContext } from "../../contexts/UserContext";
import Invoices from "../../components/Invoices";

function TeacherProfile() {
  const { user } = UseUserContext();
  const { ref, width, height } = useResizeObserver();

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative container" ref={ref}>
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative`}
        style={{
          width: width,
        }}
      >
        <div
          className={`flex flex-col justify-center p-5 fixed rounded-t-4xl z-10 bg-white border-b border-b-gray-200`}
          style={{
            width: width,
          }}
        >
          <div className="container pb-3 ">
            <p className="text-lg">Profile</p>
          </div>
          <TabList
            className={`flex flex-wrap justify-center gap-3 w-full bg-white`}
          >
            <Tab>
              <button
                type="button"
                className={`cursor-pointer inline-flex flex-col items-center rounded-full justify-center px-5 hover:bg-black hover:text-white group text-black ${
                    activeTab == 0 ? "bg-black text-white" : ""
                  } `}>
                Persol Information
              </button>
            </Tab>
            <Tab>
              <button
                type="button"
                className={`cursor-pointer inline-flex flex-col items-center rounded-full justify-center px-5 hover:bg-black hover:text-white group text-black ${
                  activeTab == 1 ? "bg-black text-white" : ""
                } `}
              >
                Billing
              </button>
            </Tab>
           </TabList>
        </div>
        {user && (
          <div className="p-10 mt-36 md:mt-32 lg:mt-28">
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

export default TeacherProfile;
