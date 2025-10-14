import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../components/CircularLoading";
import InfoCard from "../../components/InfoCard";
import LargeOverviewCard from "../../components/LargeOverviewCard";
import Report from "../../components/teacher/Reports";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { GET } from "../../utils/request";
import StudentsList from "./components/StudentsList";

function Class() {
  const { ref, width, height } = useResizeObserver();
  const [campus, setCampus] = useState(null);
  const [classProfile, setClassProfile] = useState(null);
  const [classStudents, setClassStudents] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const classId = params.clid;
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);

  document.title = `${classProfile?.class?.name} - SchoolMummy`;

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s?.id == schoolId) || null);
    }
  }, [schoolProfiles, schoolId]);

  useEffect(() => {
    if (school) {
      setCampus((school.campuses || []).find((c) => c.id == campusId) || null);
    }
  }, [school, campusId]);

  useEffect(() => {
    if (campusId && schoolId && classId) {
      GET({
        url: "/academy/class-profile",
        params: {
          campus_id: campusId,
          school_id: schoolId,
          class_id: classId,
        },
      }).then((response) => {
        if (response.profiles) {
          setClassProfile(() => response.profiles);
        } else if (response.error) {
        }
      });
    }
  }, [campusId, schoolId, classId]);

  useEffect(() => {
    if (classProfile) {
      setClassStudents((_) =>
        classProfile.students.filter(
          (student) => student.current_class.id == classId
        )
      );
    }
  }, [classProfile]);

  const [activeTab, setActiveTab] = React.useState("overview");
  const data = [
    {
      label: "Overview",
      value: "overview",
      content: (
        <div className="grid md:grid-cols-2 mt-10 gap-5">
          {classProfile != null ? (
            <>
              <LargeOverviewCard
                title={"Students"}
                number={classStudents?.length}
              />
            </>
          ) : (
            <CircularLoading />
          )}
        </div>
      ),
    },
    {
      label: "Students",
      value: "students",
      content:
        campus && classStudents != null ? (
          <StudentsList
            students={classStudents}
            campus={campus}
            school={school}
          ></StudentsList>
        ) : (
          <CircularLoading />
        ),
    },
    {
      label: "Reports",
      value: "reports",
      content:
        classProfile && classStudents &&  campus ? (
          <Report
          campus={campus}
            school={school}
            students={classStudents}
            subjects={classProfile?.subjects}
            classProfile={classProfile}
          />
        ) : (
          <CircularLoading />
        ),
    },
  ];
  return (
    <div className="relative" ref={ref}>
      <div className="container pb-3  p-2">
        <span className="text-gray-600">Class</span>
        <p className="">
          <span className="font-semibold">
            {classProfile?.class?.name}
          </span>{" "}
          - {campus?.name}
        </p>
        <p className="text-xs text-gray-600"> {school?.name}</p>
      </div>
      {school ? (
        !school.unpaid_invoices ? (
          <Tabs value={activeTab}>
            <TabsHeader
              className="rounded-none border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-5"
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
                  className={`${
                    activeTab === value ? "text-teal-700" : ""
                  } w-max text-sm p-2`}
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
        ) : (
          <InfoCard
            status={"warning"}
            message={
              "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
            }
          />
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default Class;
