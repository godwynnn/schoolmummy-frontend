import React, { useEffect, useRef, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Students from "../../components/admin/Students";
import AdminOverview from "../../components/admin/AdminOverview";
import Teachers from "../../components/admin/Teachers";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import CircularLoading from "../../components/CircularLoading";
import CampusTools from "../../components/admin/CampusTools";

function Campus() {
  const { ref } = useResizeObserver();
  const { schools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [teachers, setTeachers] = useState(null);

  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const schoolId = params.sid;
  const campusId = params.cid;

  // load school -> campus -> teachers
  useEffect(() => {
    if (schools) {
      setSchool(schools.find((s) => s.id == schoolId) || null);
    }
  }, [schools, schoolId]);

  useEffect(() => {
    if (school) {
      setCampus((school.campuses || []).find((c) => c.id == campusId) || null);
    }
  }, [school, campusId]);

  useEffect(() => {
    if (school) {
      setTeachers(
        (school.teacherProfiles || []).filter((teacher) =>
          (teacher.campus_profiles || []).some(
            (profile) => profile.campus.id == campusId
          )
        ) || []
      );
    }
  }, [school, campusId]);

  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState(""); // empty until data ready

  // build tab data when we have campus (keeps your styling/content)
  useEffect(() => {
    if (!campus) {
      setData(null);
      return;
    }

    setData([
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
        label: "Tools",
        value: "tools",
        content: <CampusTools campus={campus} school={school} />,
      },
    ]);
  }, [campus, teachers, school]);

  // Sync URL -> activeTab when the tab list (data) is ready OR location.search changes
  useEffect(() => {
    if (!data || data.length === 0) return;

    const query = new URLSearchParams(location.search);
    const tabFromUrl = query.get("tab");

    const validValues = data.map((d) => d.value);
    if (tabFromUrl && validValues.includes(tabFromUrl)) {
      // valid tab in URL -> use it
      setActiveTab(tabFromUrl);
    } else {
      // missing or invalid -> fallback to first tab and replace URL so users have a canonical link
      const first = validValues[0];
      setActiveTab(first);
      // only replace if URL is different (avoid unnecessary history noise)
      if (tabFromUrl !== first) {
        navigate(`?tab=${first}`, { replace: true });
      }
    }
    // run whenever either data or location.search changes
  }, [data, location.search, navigate]);

  // Click handler: set state immediately and push URL (so back/forward & immediate UI update)
  const handleTabClick = (value) => {
    if (value === activeTab) return;
    setActiveTab(value);
    navigate(`?tab=${value}`, { replace: false });
  };

  document.title = `${campus?.name || ""} - SchoolMummy`;

  return (
    <div className="" ref={ref}>
      {data && activeTab ? (
        <>
          <div className="md:p-2 p-2">
            <p className="text-2xl font-semibold">
              <span className="font-semibold">{campus?.name}</span> -{" "}
              {school?.name}
            </p>
          </div>

          {/* control Tabs with value={activeTab} (keeps your exact styling) */}
          <Tabs key={activeTab} value={activeTab}>
            <TabsHeader
              className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex flex-row flex-wrap gap-3"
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
                      onClick={() => handleTabClick(value)}
                      className={`${
                        activeTab === value ? "text-teal-700" : ""
                      } w-max text-sm p-2`}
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
