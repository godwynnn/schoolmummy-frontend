import React, { useEffect, useRef, useState } from "react";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useUserContext } from "../../contexts/UserContext";
import Invoices from "../../components/Invoices";
import Profile from "../../components/Profile";
import SecurityProfile from "../../components/SecurityProfile";
import PersonalDetails from "../../components/PersonalDetails";

function TeacherProfile() {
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
    <PersonalDetails user={user} />
    </div>
  );
}

export default TeacherProfile;
