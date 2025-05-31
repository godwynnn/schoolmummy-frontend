import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Students from "../../components/teacher/Students";
import AdminOverview from "../../components/admin/AdminOverview";
import CampusSettings from "../../components/admin/CampusSettings";
import { useSchoolProfilesContext } from "../../contexts/teacher/SchoolProfilesContext";
import ClassCard from "../../components/teacher/ClassCard";
import CircularLoading from "../../components/CircularLoading";
import Teachers from "../../components/teacher/Teachers";

function Campus() {
  const { ref, width, height } = useResizeObserver();
  const { schoolProfiles } = useSchoolProfilesContext();
  const [schoolProfile, setSchoolProfile] = useState(null);
  const [campusProfile, setCampusProfile] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  document.title = `${campusProfile?.campus?.name || ""} Campus - SchoolMummy`;
  useEffect(() => {
    if (schoolProfiles) {
      setSchoolProfile(
        (_) =>
          schoolProfiles.school_profiles.filter(
            (schoolProfile) => schoolProfile.school.id == schoolId
          )[0]
      );
    }
  }, [schoolProfiles]);

  useEffect(() => {
    if (schoolProfile) {
      setCampusProfile(
        (_) =>
          schoolProfile.campuses?.filter(
            (campus) => campus.campus.id == campusId
          )[0]
      );
    }
  }, [schoolProfile]);

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative container" ref={ref}>
      <div className="container pb-3">
        <span className="text-2xl font-semibold">Campus</span>
        <p className="text-2xl">
          <span className="font-semibold">{campusProfile?.campus?.name}</span>
        </p>
        <p className="text-sm"> {schoolProfile?.school?.name}</p>
      </div>
      {schoolProfile != null && campusProfile != null ? (
        schoolProfile &&
        campusProfile && (
          <Tabs
            onSelect={(index) => setActiveTab(() => index)}
            className={`flex flex-col relative`}
          >
            <TabList
              className={`flex flex-wrap md:gap-1 gap-1 w-full bg-white mt-5 text-xs md:text-sm`}
            >
              <Tab>
                <button
                  type="button"
                  className={`${
                    activeTab == 0 ? "bg-black text-white" : ""
                  } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
                >
                  Classes
                </button>
              </Tab>
              {campusProfile?.is_admin && (
                <>
                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 1 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Students
                    </button>
                  </Tab>

                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 2 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Teachers
                    </button>
                  </Tab>

                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 4 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Settings
                    </button>
                  </Tab>
                </>
              )}
            </TabList>

            <div className="p-5 mt-10 sm:mt-10 md:mt-10 lg:mt-10">
              <TabPanel>
                <div className="w-full flex flex-wrap flex-row gap-5">
                  {" "}
                  {campusProfile ? (
                    campusProfile.class_profiles.map((classProfile) => (
                      <ClassCard
                        key={classProfile.id}
                        schoolProfile={schoolProfile}
                        campusProfile={campusProfile}
                        classProfile={classProfile}
                      />
                    ))
                  ) : (
                    <CircularLoading />
                  )}
                </div>
              </TabPanel>
              {campusProfile?.is_admin && (
                <>
                  <TabPanel>
                    <Students
                      students={campusProfile.campus.students}
                      campus={campusProfile.campus}
                      schoolProfile={schoolProfile}
                    ></Students>
                  </TabPanel>

                  <TabPanel>
                    <Teachers
                      teachers={campusProfile?.campus?.teachers}
                      campus={campusProfile?.campus}
                      school={schoolProfile?.school}
                    />
                  </TabPanel>
                  <TabPanel>
                    <CampusSettings
                      campus={campusProfile?.campus}
                      school={schoolProfile?.school}
                    />
                  </TabPanel>
                </>
              )}
            </div>
          </Tabs>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default Campus;
