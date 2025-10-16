import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { School } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../components/CircularLoading";
import InfoCard from "../../components/InfoCard";
import OverviewCard from "../../components/OverviewCard";
import Report from "../../components/teacher/Reports";
import StudentsList from "../../components/teacher/StudentsList";
import { GET } from "../../utils/request";

function Class() {
  const { ref, width, height } = useResizeObserver();
  const [schoolProfile, setSchoolProfile] = useState(null);
  const [teacherCampusProfile, setCampusProfile] = useState(null);
  const [teacherClassProfile, setClassProfile] = useState(null);
  const [classStudents, setClassStudents] = useState(false);
  const params = useParams();
  const schoolProfileId = params.spid;
  const campusProfileId = params.cpid;
  const classId = params.cid;

  document.title = `${teacherClassProfile?.class?.section?.name} ${teacherClassProfile?.class?.index} - SchoolMummy`;

  useEffect(() => {
    if (campusProfileId && schoolProfileId && classId) {
      GET({
        url: "/academy/class-profile",
        params: { campus_profile_id: campusProfileId, school_profile_id: schoolProfileId, class_id:classId },
      }).then((response) => {
        if (response.profiles) {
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
    if (teacherClassProfile) {
      setClassStudents((_) =>
        teacherClassProfile.students.filter(
          (student) => student.current_class.id == classId
        )
      );
    }
  }, [teacherClassProfile]);

  const [activeTab, setActiveTab] = React.useState("overview");
  const data = [
    {
      label: "Overview",
      value: "overview",
      content: (
        <div className="w-full flex flex-wrap flex-row gap-5">
          {teacherClassProfile ? (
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
        teacherCampusProfile && classStudents ? (
          <StudentsList
            students={classStudents}
            teacherCampusProfile={teacherCampusProfile}
          ></StudentsList>
        ) : (
          <CircularLoading />
        ),
    },
    {
      label: "Reports",
      value: "reports",
      content:
        teacherClassProfile && classStudents ? (
          <Report
            students={classStudents}
            subjects={teacherClassProfile?.subjects}
            teacherClassProfile={teacherClassProfile}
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
            {teacherClassProfile?.class?.section?.name} {teacherClassProfile?.class?.index}
          </span>{" "}
          - {teacherCampusProfile?.campus?.name}
        </p>
        <p className="text-sm"> {schoolprofile?.name}</p>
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
