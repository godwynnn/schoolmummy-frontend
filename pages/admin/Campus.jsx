import React, { useEffect, useRef, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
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
import { usePlanContext } from "../../contexts/PlanContext";

function Campus() {
  const { ref, width, height } = useResizeObserver();
  const { plan } = usePlanContext();
  const { schools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [teachers, setTeachers] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  document.title = `${campus?.name} - SchoolMummy`;

  console.log(school);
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
          hide: !(
            plan &&
            plan?.name.toLowerCase() != "free" &&
            school?.require_report_pin
          ),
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
      {data ? (
        <>
          <div className="md:p-2 p-2">
            <p className="text-2xl font-semibold">
              <span className="font-semibold">{campus?.name}</span> -{" "}
              {school?.name}
            </p>
          </div>
          <Tabs value={activeTab}>
            <TabsHeader
              className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-3"
              indicatorProps={{
                className:
                  "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
              }}
            >
              {data.map(
                ({ label, value, hide }) =>
                  !hide && (
                    <Tab
                      key={value}
                      value={value}
                      onClick={() => setActiveTab(value)}
                      className={`${
                        activeTab === value ? "text-teal-700" : ""
                      } w-max text-sm  p-2`}
                    >
                      {label}
                    </Tab>
                  )
              )}
            </TabsHeader>
            <TabsBody>
              {data.map(
                ({ value, content, hide }) =>
                 !hide && (
                    <TabPanel key={value} value={value}>
                      {content}
                    </TabPanel>
                  )
              )}
            </TabsBody>
          </Tabs>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default Campus;
