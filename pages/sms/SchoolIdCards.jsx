import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import StudentIdCards from "./components/StudentIdCards";
import TeacherIdCards from "./components/TeacherIdCards";

export default function SchoolIdCards() {
  const { school, getSchool } = useOutletContext();
  const { isLoading } = useLoadingContext();
  const [activeTab, setActiveTab] = useState("teachers");
  if (!school)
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
          data={school.teacher_school_profiles || []}
          school={school}
          role="Teacher"
        />
      ),
    },
    {
      label: "Students",
      value: "students",
      content: (
        <StudentIdCards
          data={school.student_school_profiles || []}
          school={school}
          role="Student"
        />
      ),
    },
  ];

  return (
    <section className="">
      <div className="">
        <span className="font-semibold text-xl">Campus ID Cards</span>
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
