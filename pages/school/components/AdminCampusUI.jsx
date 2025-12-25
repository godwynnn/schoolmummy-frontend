import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import CampusTools from "./CampusTools";
import ClassCard from "./ClassCard";
import Students from "./Students";
import Teachers from "./Teachers";



function AdminCampusUI({campus, school, teacherCampusProfile}) {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState(""); // empty until data ready
  const location = useLocation();
  const navigate = useNavigate();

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

  useEffect(()=>{
          setData([
        {
          label: "Classes",
          value: "classes",
          content: (
            <div className="grid md:grid-cols-3 gap-5 max-w-7xl mx-auto">
              { 
                teacherCampusProfile.teacher_class_profiles?.length ? (
                        teacherCampusProfile.teacher_class_profiles?.map((cls) => (
                          <ClassCard
                            key={cls.id}
                            school={school}
                            campus={campus}
                            cls={cls.class}
                          />
                        ))
                      ) 
              // school.classes.length ? (
              //   school.classes.map((cls) => (
              //     <ClassCard
              //       key={cls.id}
              //       school={school}
              //       campus={campus}
              //       cls={cls}
              //     />
              //   ))
              // )
               : (
                <p>No class has been assigned to you. You can assign one to yourself</p>
              )}
            </div>
          ),
        },
        {
          label: "Students",
          value: "students",
          content: <Students  school={school} campus={campus} students={campus?.students} />,
        },
        {
          label: "Teachers",
          value: "teachers",
          content: (
            <Teachers campus={campus} school={school} teachers={campus?.teachers} />
          ),
        },
        {
          label: "Manage",
          value: "manage",
          content: <CampusTools campus={campus} school={school} />,
        },
      ]);
  }, [campus, school])


  return data && activeTab ? (
    <>
      <Tabs key={activeTab} value={activeTab}>
        <TabsHeader
          className="rounded-none bg-transparent p-0 flex flex-row flex-wrap gap-3"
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

        <TabsBody className="p-2">
          {data.map(
            ({ value, content, hide }) =>
              !hide && (
                <TabPanel key={value} value={value} className="px-0">
                  {content}
                </TabPanel>
              )
          )}
        </TabsBody>
      </Tabs>
    </>
  ) : (
    <CircularLoading />
  );
}

export default AdminCampusUI;
