import {
    Tab,
    TabPanel,
    Tabs,
    TabsBody,
    TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import InfoCard from "../../components/InfoCard";
import NotFound from "../../components/NotFound";
import CampusTools from "../../components/teacher/CampusTools";
import ClassCard from "../../components/teacher/ClassCard";
import Students from "../../components/teacher/Students";
import Teachers from "../../components/teacher/Teachers";
import { GET } from "../../utils/request";

function Campus() {
  const [schoolProfile, setSchoolProfile] = useState(null);
  const [campusProfile, setCampusProfile] = useState(null);
  const [campusTeachers, setCampusTeachers] = useState(null);
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const schoolId = params.sid;
  const campusId = params.cid;

  document.title = `${campusProfile?.campus?.name || ""} - SchoolMummy`;

  useEffect(() => {
    if (campusId && schoolId) {
      GET({
        url: "/academy/campus-teachers",
        params: { campus_id: campusId, school_id: schoolId },
      }).then((response) => {
        if (response.teachers) {
          setCampusTeachers(() => response.teachers);
        } else if (response.error) {
          setCampusTeachers(() => false);
        }
      });
    }
  }, [campusId, schoolId]);

  useEffect(() => {
    if (campusId && schoolId) {
      GET({
        url: "/academy/school-campus-profile",
        params: { campus_id: campusId, school_id: schoolId },
      }).then((response) => {
        if (response.profile) {
          setCampusProfile(() => response.profile);
          setSchoolProfile(() => response.profile.school_profile);
        } else if (response.error) {
          setCampusProfile(() => false);
          setSchoolProfile(() => false);
        }
      });
    }
  }, [campusId, schoolId]);

  const [activeTab, setActiveTab] = useState("classes");
  const [data, setData] = useState(null);

  // Build tab data once profile is loaded
  useEffect(() => {
    if (campusProfile) {
      const baseTabs = [
        {
          label: "Classes",
          value: "classes",
          content: (
            <div className="w-full flex flex-wrap flex-row gap-5">
              {campusProfile ? (
                campusProfile.class_profiles.map((classProfile) => (
                  <ClassCard
                    key={classProfile.id}
                    schoolProfile={schoolProfile}
                    campusProfile={campusProfile}
                    classProfile={classProfile}
                  />
                ))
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
              students={campusProfile.students}
              campus={campusProfile?.campus}
              schoolProfile={schoolProfile}
            />
          ),
        },
      ];

      if (campusProfile.is_admin) {
        baseTabs.push(
          {
            label: "Teachers",
            value: "teachers",
            content: (
              <Teachers
                teachers={campusTeachers}
                campus={campusProfile?.campus}
                school={schoolProfile?.school}
              />
            ),
          },
          {
            label: "Tools",
            value: "tools",
            content: (
              <CampusTools
                campus={campusProfile?.campus}
                school={schoolProfile?.school}
              />
            ),
          }
        );
      }

      setData(baseTabs);
    }
  }, [campusProfile, campusTeachers, schoolProfile]);

  // Sync activeTab with ?tab= in URL
  useEffect(() => {
    if (data && data.length > 0) {
      const queryParams = new URLSearchParams(location.search);
      let currentTab = queryParams.get("tab");

      const validTabs = data.map((t) => t.value);

      // If invalid or missing, fallback to first available
      if (!currentTab || !validTabs.includes(currentTab)) {
        currentTab = validTabs[0];
        queryParams.set("tab", currentTab);
        navigate({ search: queryParams.toString() }, { replace: true });
      }

      setActiveTab(currentTab);
    }
  }, [location.search, data, navigate]);

  // Handle tab changes
  const handleTabChange = (value) => {
    const queryParams = new URLSearchParams(location.search);
    queryParams.set("tab", value);
    navigate({ search: queryParams.toString() });
  };

  return schoolProfile != null && campusProfile != null ? (
    <div className="relative container md:p-5 p-3">
      {schoolProfile && campusProfile ? (
        <>
          <div className="container pb-3">
            <span className="text-md font-semibold">Campus</span>
            <p className="text-2xl">
              <span className="font-semibold">
                {campusProfile?.campus?.name}
              </span>
            </p>
            <p className="text-sm"> {schoolProfile?.school?.name}</p>
          </div>
          {!campusProfile.school.unpaid_invoices ? (
            <>
              {data ? (
                <Tabs
                  key={activeTab}
                  value={activeTab}
                  onChange={(value) => handleTabChange(value)}
                  className="w-full"
                >
                  <TabsHeader
                    className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-3"
                    indicatorProps={{
                      className:
                        "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none transition-all duration-300",
                    }}
                  >
                    {data.map(
                      ({ label, value, hide }) =>
                        !hide && (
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
              ) : (
                <CircularLoading />
              )}
            </>
          ) : (
            <InfoCard
              status={"warning"}
              message={
                "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
              }
            />
          )}
        </>
      ) : (
        <NotFound />
      )}
    </div>
  ) : (
    <CircularLoading />
  );
}

export default Campus;
