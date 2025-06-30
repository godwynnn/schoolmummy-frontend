import React, { useEffect, useRef, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
// import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Students from "../../components/admin/Students";
import AdminOverview from "../../components/admin/AdminOverview";
import CampusSettings from "../../components/admin/CampusSettings";
import Teachers from "../../components/admin/Teachers";
import ReportPins from "../../components/admin/ReportPins";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import CircularLoading from "../../components/CircularLoading";

function Campus() {
  const { ref, width, height } = useResizeObserver();
  const { schools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [teachers, setTeachers] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  document.title = `${campus?.name} - SchoolMummy`;
  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schools]);

  useEffect(() => {
    if (school) {
      setCampus(
        (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
      );
    }
  }, [school]);

  useEffect(() => {
    if (school) {
      setTeachers((_) =>
        school.teacherProfiles?.filter(
          (teacher) =>
            teacher.campus_profiles.filter(
              (profile, _) => profile.campus.id == campusId
            )[0]
        )
      );
    }
  }, [school]);

  const [activeTab, setActiveTab] = React.useState("overview");
  const [data, setData] = useState(null);

  useEffect(() => {
    if (campus) {
      setData(() => [
        {
          label: "Overview",
          value: "overview",
          content: (
            <AdminOverview
              students_count={campus?.students?.length}
              teachers_count={teachers?.length}
            />
          ),
        },
        {
          label: "Students",
          value: "students",
          content: <Students campus={campus} students={campus?.students} />,
        },
        {
          label: "Teachers",
          value: "teachers",
          content: (
            <Teachers campus={campus} school={school} teachers={teachers} />
          ),
        },
        {
          label: "PINS",
          value: "pins",
          content: <ReportPins campus={campus} />,
        },
        {
          label: "Settings",
          value: "settings",
          content: <CampusSettings campus={campus} school={school} />,
        },
      ]);
    }
  }, campus);

  return (
    <div className="" ref={ref}>
      {
        data ?
        <>
      <div className="md:p-2 p-2">
        <p className="text-2xl font-semibold">
          <span className="font-semibold">{campus?.name}</span> - {school?.name}
        </p>
      </div>
      <Tabs value={activeTab} >
        <TabsHeader
        
          className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-3"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
          }}
        >
          {data.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => setActiveTab(value)}
              className={`${activeTab === value ? "text-teal-700" : ""} w-max text-sm  p-2`}
            >
              {label}
            </Tab>
          ))}
        </TabsHeader>
        <TabsBody>
          {data.map(({ value, content }) => (
            <TabPanel key={value} value={value}>
              {content}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
        </>
      :
      <CircularLoading />
      }
      {/* 
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative mt-10`}
        // style={{
        //   width: width,
        // }}
      >
        <div
          className={`bg-white`}
          // style={{
          //   width: width,
          // }}
        >
          <TabList
            className={`flex gap-1 w-full flex-wrap bg-white overflow-x-auto`}
          >
            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 0 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center w-max text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Overview
              </button>
            </Tab>
            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 1 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center w-max text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Students
              </button>
            </Tab>

            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 2 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center w-max text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Teachers
              </button>
            </Tab>
            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 3 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center w-max text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                PINS
              </button>
            </Tab>

            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 4 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center w-max text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Settings
              </button>
            </Tab>
          </TabList>
        </div>
        {school && (
          <div className="p-2 pt-10">
            <TabPanel>
              <AdminOverview
                students_count={campus?.students?.length}
                teachers_count={teachers?.length}
              />
            </TabPanel>
            {campus && (
              <>
                <TabPanel>
                  <Students
                    students={campus?.students}
                    campus={campus}
                  ></Students>
                </TabPanel>

                <TabPanel>
                  <Teachers teachers={teachers} school={school} />
                </TabPanel>
                <TabPanel>
                  <ReportPins campus={campus} />
                </TabPanel>
              </>
            )}
            <TabPanel>
              <CampusSettings campus={campus} school={school} />
            </TabPanel>
          </div>
        )}
      </Tabs> */}
    </div>
  );
}

export default Campus;
