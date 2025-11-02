import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useState } from "react";
import CircularLoading from '../../components/CircularLoading';
import { SchoolClassTestList } from "../cbt/components/SchoolClassTestList";
import Report from "./components/Reports";
import StudentsList from './components/StudentsList';


export default function AdminClassUI({school, teacherClassProfile, classStudents, campus}) {
    const [activeTab, setActiveTab] = useState("overview");

  const data = [
    // {
    //   label: "Overview",
    //   value: "overview",
    //   content: (
    //     <div className="grid md:grid-cols-2 mt-10 gap-5">
    //       {teacherClassProfile != null ? (
    //         <>
    //           <LargeOverviewCard
    //             title={"Students"}
    //             number={classStudents?.length}
    //           />
    //         </>
    //       ) : (
    //         <CircularLoading />
    //       )}
    //     </div>
    //   ),
    // },
    {
      label: "Students",
      value: "students",
      content:
        campus && classStudents != null ? (
          <StudentsList
            students={classStudents}
            campus={campus}
            school={school}
          ></StudentsList>
        ) : (
          <CircularLoading />
        ),
    },
    {
      label: "Reports",
      value: "reports",
      content:
        teacherClassProfile && classStudents && campus ? (
          <Report
            campus={campus}
            school={school}
            students={classStudents}
            subjects={teacherClassProfile?.subjects}
            teacherClassProfile={teacherClassProfile}
          />
        ) : (
          <CircularLoading />
        ),
    },
     {
          label: "Tests",
          value: "tests",
          content:
            teacherClassProfile && campus && school ? (
              <SchoolClassTestList school={school} campus={campus} cls={teacherClassProfile.class} />
            ) : (
              <CircularLoading />
            ),
        },
  ];
  return (
    <div>
           <Tabs value={activeTab}>
            <TabsHeader
              className="rounded-none border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-5"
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
    </div>
  )
}
