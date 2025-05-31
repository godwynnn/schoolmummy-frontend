import React, { useEffect, useRef, useState } from "react";
import useResizeObserver from "use-resize-observer";
import { useUserContext } from "../../contexts/UserContext";
import PersonalDetails from "../../components/PersonalDetails";

function TeacherProfile() {
  document.title = 'My Profile - SchoolMummy'
  const { user } = useUserContext();
  const { ref, width, height } = useResizeObserver();

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative" ref={ref}>
      <div className="">
        <span className="text-2xl font-semibold">
          My Profile
        </span>
      </div>
      <div className="mt-10">

    <PersonalDetails user={user} />
      </div>
    </div>
  );
}

export default TeacherProfile;
