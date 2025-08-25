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
import InfoCard from "../../components/InfoCard";
import { GET } from "../../utils/request";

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
    if (campusProfileId && schoolProfileId && classId) {
      GET({
        url: "/teacher/class-profile",
        params: { campus_profile_id: campusProfileId, school_profile_id: schoolProfileId, class_id:classId },
      }).then((response) => {
        if (response.profiles) {
          console.log(response.profiles)
          setCampusProfile(() => response.profiles.campus_profile);
          setSchoolProfile(() => response.profiles.school_profile);
          setClassProfile(() => response.profiles.class_profile);
        } else if (response.error) {
          setCampusProfile(() => false);
          setSchoolProfile(() => false);
          setClassProfile(() => false)
        }
      });
    }
  }, [campusProfileId, schoolProfileId, classId]);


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
      content:
        campusProfile && classStudents ? (
          <StudentsList
            students={classStudents}
            campusProfile={campusProfile}
          ></StudentsList>
        ) : (
          <CircularLoading />
        ),
    },
    {
      label: "Reports",
      value: "reports",
      content:
        classProfile && classStudents ? (
          <Report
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
      {schoolProfile ? (
        !schoolProfile.school.unpaid_invoices ? (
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
