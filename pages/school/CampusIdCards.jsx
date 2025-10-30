import {
    Tab,
    TabPanel,
    Tabs,
    TabsBody,
    TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import IdCard from "./components/IdCard"; // 👈 use the new component
import TeacherIdCards from "./components/TeacherIdCards";

export default function CampusIdCards() {
  const { sid: schoolId, cid: campusId } = useParams();
  const { isLoading } = useLoadingContext();
  const { schoolProfiles } = useSchoolProfilesContext();

  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [activeTab, setActiveTab] = useState("teachers");

  // Load school
  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s.id == schoolId) || null);
    }
  }, [schoolProfiles, schoolId]);

  // Load campus
  useEffect(() => {
    if (school) {
      setCampus((school.campuses || []).find((c) => c.id == campusId) || null);
    }
  }, [school, campusId]);

  if (!school || !campus)
    return (
      <section className="container mx-auto py-10">
        <CircularLoading />
      </section>
    );

  const tabs = [
    {
      label: "Teachers",
      value: "teachers",
      content: (
        
        <TeacherIdCards   
        data={school.teacher_campus_profiles || []}
          school={school}
          campus={campus}
          role="Teacher" />
      ),
    },
    {
      label: "Students",
      value: "students",
      content: (
        <IdCardGrid
          data={campus.students || []}
          school={school}
          campus={campus}
          role="Student"
        />
      ),
    },
  ];

  return (
    <section className="relative container mx-auto">
      <div className="pb-3 p-2">
        <span className="text-gray-600 text-sm">Campus ID Cards</span>
        <p className="text-lg font-semibold">{campus?.name}</p>
        <p className="text-sm">{school?.name}</p>
      </div>

      <Tabs value={activeTab}>
        <TabsHeader
          className="rounded-none bg-transparent p-0 flex flex-row flex-wrap gap-3"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
          }}
        >
          {tabs.map(({ label, value }) => (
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
          {tabs.map(({ value, content }) => (
            <TabPanel key={value} value={value}>
              {isLoading ? <CircularLoading /> : content}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </section>
  );
}

// ✅ Simplified Grid Layout using the CampusIdCard component
function IdCardGrid({ data, school, campus, role }) {
  if (!data?.length)
    return (
      <div className="text-center py-10 text-gray-500">
        No {role.toLowerCase()}s found.
      </div>
    );
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 xl:grid-cols-4  py-5">
      {data.map((item) => {
        return <IdCard key={item.user.id} role={role} campus={campus} school={school} user={item.user} />;
      })}
    </div>
  );
}
