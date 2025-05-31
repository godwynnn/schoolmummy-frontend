import React, { useEffect, useRef, useState } from "react";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import PersonalDetails from "../../../components/PersonalDetails";
import { useUserContext } from "../../../contexts/UserContext";
import Invoices from "../../../components/Invoices";
import CircularLoading from "../../../components/CircularLoading";

function AdminProfile() {
  const { user } = useUserContext();
  const { ref, width, height } = useResizeObserver();

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative container" ref={ref}>
      <div className="">
        <span className="text-2xl font-semibold">My Profile</span>
      </div>

      {user ? (
        <div className="mt-5">
          <PersonalDetails user={user} />
        </div>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default AdminProfile;
