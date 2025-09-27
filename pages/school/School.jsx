import {
    Tab,
    TabPanel,
    Tabs,
    TabsBody,
    TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../components/CircularLoading";
import InfoCard from "../../components/InfoCard";
import NotFound from "../../components/NotFound";
import AdminOverview from "../../components/school/AdminOverview";
import CampusCard from "../../components/school/CampusCard";
import Campuses from "../../components/school/Campuses";
import SchoolSettings from "../../components/school/SchoolSettings";
import Students from "../../components/school/Students";
import Teachers from "../../components/school/Teachers";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useUserContext } from "../../contexts/UserContext";

function School() {
  const { ref } = useResizeObserver();
  const { schoolProfiles } = useSchoolProfilesContext();
  // const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const { user } = useUserContext();
  const params = useParams();
  const schoolId = params.id;
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get("tab") || "overview";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setActiveTab(q.get("tab") || "overview");
  }, [location.search]);


    // useEffect(() => {
    //   if (school) {
    //     setTeacherSchoolProfile(
    //       () =>
    //         school.teacherProfiles.filter(
    //           (profile) => user.id == profile.user.id
    //         )[0]
    //     );
    //   }
    // }, [school]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s.school.id == schoolId)?.school || '');
    }
  }, [schoolProfiles, schoolId]);
  
  useEffect(() => {
    if (schoolProfiles) {
      setTeacherSchoolProfile(() => schoolProfiles.find((s) => s.school.id == schoolId) || '');
    }
  }, [schoolProfiles, schoolId]);


  document.title = `${school?.name || ""} - SchoolMummy`;

  const data = school && [
    {
      label: "Overview",
      value: "overview",
      content: (
        <AdminOverview
          students_count={school?.students?.length}
          teachers_count={school?.teachers?.length}
        />
      ),
    },
    {
      label: "Students",
      value: "students",
      content: <Students students={school?.students} />,
    },
    {
      label: "Teachers",
      value: "teachers",
      content: (
        <Teachers
          teachers={school?.teachers}
          school={school}
        />
      ),
    },
    {
      label: "Campuses",
      value: "campuses",
      content: <Campuses school={school} />,
    },
    {
      label: "Settings",
      value: "settings",
      content: <SchoolSettings school={school} />,
    },
  ];

  const handleTabChange = (value) => {
    setActiveTab(value);
    navigate(`?tab=${value}`, { replace: false }); // 👈 push tab to URL
  };

  return (
    <div className="relative" ref={ref}>
      {school != null ? school.id ? (
        <>
          <div className="p-2">
            <div>
              <span className="text-gray-500">School</span>
            </div>
            <div className="container pb-3">
              <p className="text-xl font-semibold ">{school?.name}</p>
            </div>
          </div>
          {school.user.id == user.id ? (
            <>
              <Tabs key={activeTab} value={activeTab}>
                <TabsHeader
                  className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-3"
                  indicatorProps={{
                    className:
                      "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none transition-all duration-300",
                  }}
                >
                  {data.map(({ label, value }) => (
                    <Tab
                      key={value}
                      value={value}
                      onClick={() => handleTabChange(value)}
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
                    <TabPanel key={value} value={value} className="p-0">
                      <div className="p-3">{content}</div>
                    </TabPanel>
                  ))}
                </TabsBody>
              </Tabs>
            </>
          ) : (
            <div className="p-2">

              {" "}
              {school && !school?.unpaid_invoices ? (
                teacherSchoolProfile?.campus_profiles?.length > 0 ? (
                  <div className="w-full flex flex-wrap gap-5 mt-10">
                    {teacherSchoolProfile?.campus_profiles.map((campus) => (
                      <CampusCard key={campus.id} campus={campus.campus} />
                    ))}
                  </div>
                ) : (
                  <>
                    <div className="text-center">
                      <p>You have not been added to a campus yet.</p>
                      <p>Contact School administrator</p>
                    </div>
                  </>
                )
              ) : (
                <InfoCard
                  status={"warning"}
                  message={
                    "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
                  }
                />
              )}
            </div>
          )}
        </>
      ) :
      <NotFound />
      : (
        <CircularLoading />
      )}
    </div>
  );
}

export default School;
