import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Students from "../../components/teacher/Students";
import CampusSettings from "../../components/teacher/CampusSettings";
import { useSchoolProfilesContext } from "../../contexts/teacher/SchoolProfilesContext";
import CircularLoading from "../../components/CircularLoading";
import Report from "../../components/teacher/Reports";
import OverviewCard from "../../components/OverviewCard";
import { School } from "@mui/icons-material";

function Class() {
  const { ref, width, height } = useResizeObserver();
  const { schoolProfiles } = useSchoolProfilesContext();
  const [schoolProfile, setSchoolProfile] = useState(false);
  const [campusProfile, setCampusProfile] = useState(false);
  const [campusClass, setCampusClass] = useState(false);
  const [classStudents, setClassStudents] = useState(false);
  const params = useParams();
  const schoolProfileId = params.spid;
  const campusProfileId = params.cpid;
  const classId = params.cid;

  document.title = `${campusClass?.class?.section?.name} ${campusClass?.class?.index} - SchoolMummy`
  useEffect(() => {
    if (schoolProfiles) {
      setSchoolProfile(
        (_) =>
          schoolProfiles.school_profiles.filter(
            (schoolProfile) => schoolProfile.id == schoolProfileId
          )[0]
      );
    }
  }, [schoolProfiles]);
  useEffect(() => {
    if (campusProfile) {
      setClassStudents((_) =>
        campusProfile.students.filter(
          (student) => student.current_class.id == classId
        )
      );
    }
  }, [campusProfile]);

  useEffect(() => {
    if (schoolProfile) {
      setCampusProfile(
        (_) =>
          schoolProfile.campuses?.filter(
            (campus) => campus.id == campusProfileId
          )[0]
      );
    }
  }, [schoolProfile]);

  useEffect(() => {
    if (campusProfile) {
      setCampusClass(
        (_) =>
          campusProfile.class_profiles?.filter(
            (classProfile) => classProfile.class.id == classId
          )[0]
      );
    }
  }, [campusProfile]);

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative" ref={ref}>
      <div className="container pb-3">
        <span className="text-xl font-semibold">
          Class
        </span>
        <p className="md:text-2xl">
          <span className="font-semibold">
            {campusClass?.class?.section?.name} {campusClass?.class?.index}
          </span>{" "}
          - {campusProfile?.campus?.name}
        </p>
        <p className="text-sm"> {schoolProfile?.school?.name}</p>
      </div>
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative`}
      >
        <TabList
          className={`flex flex-wrap md:gap-1 gap-1 w-full bg-white mt-5 sm:text-sm text-xs font-semibold`}
        >
          <Tab>
            <button
              type="button"
              className={`${
                activeTab == 0 ? "bg-black text-white" : ""
              } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
            >
              Overview
            </button>
          </Tab>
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
              Report
            </button>
          </Tab>
        </TabList>

        {schoolProfile && (
          <div className="p-5 mt-10 sm:mt-10 md:mt-10 lg:mt-10">
            <TabPanel>
              <div className="w-full flex flex-wrap flex-row gap-5">
                
                {campusClass ? 
                <>
                <OverviewCard title={"Students"} Icon={School} number={classStudents.length} /></> : <CircularLoading />}
              </div>
            </TabPanel>
            <TabPanel>
              {campusProfile && (
                <Students
                  students={classStudents}
                  campus={campusProfile.campus}
                ></Students>
              )}
            </TabPanel>

            <TabPanel>
              <Report
                students={classStudents}
                subjects={campusClass.subjects}
                campusClass={campusClass}
              />
            </TabPanel>
          </div>
        )}
      </Tabs>
    </div>
  );
}

export default Class;
