import React, { useEffect, useRef, useState } from "react";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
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
import { useUserContext } from "../../contexts/UserContext";
import ClassCard from "../../components/teacher/ClassCard";
import NotFound from "../../components/NotFound";

function Campus() {
  const { ref } = useResizeObserver();
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [teachers, setTeachers] = useState(null);
  const { user } = useUserContext();
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const schoolId = params.sid;
  const campusId = params.cid;

  // load school -> campus -> teachers
  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        () =>
          schoolProfiles.find((s) => s.school?.id == schoolId)?.school || null
      );
    }
  }, [schoolProfiles, schoolId]);

  useEffect(() => {
    if (school) {
      setCampus((school.campuses || []).find((c) => c.id == campusId) || null);
    }
  }, [school, campusId]);

  document.title = `${campus ? campus.name : ""} - SchoolMummy`;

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
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);
  const [teacherCampusProfile, setTeacherCampusProfile] = useState(null);
  // build tab data when we have campus (keeps your styling/content)
  useEffect(() => {
    if (schoolProfiles) {
      setTeacherSchoolProfile(
        () => schoolProfiles.find((s) => s.school.id == schoolId) || ""
      );
    }
  }, [schoolProfiles, schoolId]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setTeacherCampusProfile(() =>
        teacherSchoolProfile.campus_profiles.find(
          (profile) => profile.campus.id == campusId
        )
      );
    }
  }, [teacherSchoolProfile]);

  console.log(teacherSchoolProfile);

  useEffect(() => {
    if (!campus) {
      setData(null);
      return;
    }
    if (school.user.id == user.id) {
      setData([
        // {
        //   label: "Overview",
        //   value: "overview",
        //   content: (
        //     <AdminOverview
        //       students_count={campus?.students?.length}
        //       teachers_count={teachers?.length}
        //     />
        //   ),
        // },
         {
          label: "Classes",
          value: "classes",
          content: (
            <div className="w-full flex flex-wrap flex-row gap-5">
              {teacherCampusProfile != null ? (
                teacherCampusProfile.class_profiles.length ? (
                  teacherCampusProfile.class_profiles.map((classProfile) => (
                    <ClassCard
                      key={classProfile.id}
                      schoolProfile={teacherSchoolProfile}
                      campusProfile={teacherCampusProfile}
                      classProfile={classProfile}
                    />
                  ))
                ) : (
                  <p>No class has been assigned to you. Check with an admin</p>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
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
    } else {
      const baseTabs = [
        {
          label: "Classes",
          value: "classes",
          content: (
            <div className="w-full flex flex-wrap flex-row gap-5">
              {teacherCampusProfile != null ? (
                teacherCampusProfile.class_profiles.length ? (
                  teacherCampusProfile.class_profiles.map((classProfile) => (
                    <ClassCard
                      key={classProfile.id}
                      schoolProfile={teacherSchoolProfile}
                      campusProfile={teacherCampusProfile}
                      classProfile={classProfile}
                    />
                  ))
                ) : (
                  <p>No class has been assigned to you. Check with an admin</p>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
          ),
        },
        {
          label: "Students",
          value: "students",
          content: (
            <Students
              students={teacherCampusProfile?.students}
              campus={teacherCampusProfile?.campus}
              schoolProfile={teacherSchoolProfile}
            />
          ),
        },
      ];

      if (teacherCampusProfile?.is_admin) {
        baseTabs.push(
          {
            label: "Teachers",
            value: "teachers",
            content: (
              <Teachers
                teachers={school.teachers}
                campus={teacherCampusProfile?.campus}
                school={school}
              />
            ),
          },
          {
            label: "Tools",
            value: "tools",
            content: (
              <CampusTools
                campus={teacherCampusProfile?.campus}
                school={school}
              />
            ),
          }
        );
      }

      setData(baseTabs);
    }
  }, [campus, teachers, school, teacherCampusProfile, teacherSchoolProfile]);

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

  console.log(teacherCampusProfile);
  return teacherSchoolProfile != null ? (
    teacherSchoolProfile && teacherCampusProfile != null ? (
      <div className="" ref={ref}>
        <div className="md:p-2 p-2">
          <p className="text-2xl font-semibold">
            <span className="font-semibold">{campus?.name}</span> -{" "}
            {school?.name}
          </p>
        </div>
        {school ? (
          school.user.id == user.id || teacherCampusProfile ? (
            data && activeTab ? (
              <>
                {/* <div className="md:p-2 p-2">
                <p className="text-2xl font-semibold">
                  <span className="font-semibold">{campus?.name}</span> -{" "}
                  {school?.name}
                </p>
              </div> */}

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
            )
          ) : (
            <p>You do not have access to this campus</p>
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    ) : (
      <NotFound />
    )
  ) : (
    <CircularLoading />
  );
}

export default Campus;
