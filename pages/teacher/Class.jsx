import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { useSchoolProfilesContext } from "../../contexts/teacher/SchoolProfilesContext";
import CircularLoading from "../../components/CircularLoading";
import Report from "../../components/teacher/Reports";
import OverviewCard from "../../components/OverviewCard";
import { School } from "@mui/icons-material";
import StudentsList from "../../components/teacher/StudentsList";

function Class() {
  const { ref, width, height } = useResizeObserver();
  const { schoolProfiles } = useSchoolProfilesContext();
  const [schoolProfile, setSchoolProfile] = useState(null);
  const [campusProfile, setCampusProfile] = useState(null);
  const [classProfile, setClassProfile] = useState(null);
  const [classStudents, setClassStudents] = useState(false);
  const params = useParams();
  const schoolProfileId = params.spid;
  const campusProfileId = params.cpid;
  const classId = params.cid;

  document.title = `${classProfile?.class?.section?.name} ${classProfile?.class?.index} - SchoolMummy`;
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
    if (classProfile) {
      setClassStudents((_) =>
        classProfile.students.filter(
          (student) => student.current_class.id == classId
        )
      );
    }
  }, [classProfile]);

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
      setClassProfile(
        (_) =>
          campusProfile.class_profiles?.filter(
            (classProfile) => classProfile.class.id == classId
          )[0]
      );
    }
  }, [campusProfile]);

  const [activeTab, setActiveTab] = React.useState("overview");
  const data = [
    {
      label: "Overview",
      value: "overview",
      content: (
        <div className="w-full flex flex-wrap flex-row gap-5">
          {classProfile ? (
            <>
              <OverviewCard
                title={"Students"}
                Icon={School}
                number={classStudents.length}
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
      content: campusProfile && classStudents ? (
        <StudentsList
          students={classStudents}
          campus={campusProfile.campus}
        ></StudentsList>
      ):<CircularLoading />,
    },
    {
      label: "Reports",
      value: "reports",
      content: classProfile && classStudents ? (
        <Report
          students={classStudents}
          subjects={classProfile?.subjects}
          classProfile={classProfile}
        />
      ): <CircularLoading />,
    },
  ];
  return (
    <div className="relative md:p-5 p-3" ref={ref}>
      <div className="container pb-3">
        <span className="text-2xl font-semibold">Class</span>
        <p className="md:text-2xl">
          <span className="font-semibold">
            {classProfile?.class?.section?.name} {classProfile?.class?.index}
          </span>{" "}
          - {campusProfile?.campus?.name}
        </p>
        <p className="text-sm"> {schoolProfile?.school?.name}</p>
      </div>
      {
        schoolProfile ?
      <Tabs value={activeTab}>
        <TabsHeader
          className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-5"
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
      :
      <CircularLoading />
      }
    </div>
  );
}

export default Class;
