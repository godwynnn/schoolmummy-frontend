import React, { useEffect, useRef, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Students from "../../components/admin/Students";
import AdminOverview from "../../components/admin/AdminOverview";
import CampusSettings from "../../components/admin/CampusSettings";
import Teachers from "../../components/admin/Teachers";
import ResultPins from "../../components/admin/ResultPins";

function Campus() {
  const { ref, width, height } = useResizeObserver();
  const { schools } = useSchoolsContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;

  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
      setCampus(
        (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
      );
    }
  }, [schools, school,campusId]);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative container" ref={ref}>
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative`}
        // style={{
        //   width: width,
        // }}
      >
        <div
          className={`flex flex-col justify-center p-5 rounded-t-4xl z-10 bg-white border-b border-b-gray-200`}
          // style={{
          //   width: width,
          // }}
        >
          <div className="container pb-3 ">
            <p className="text-lg">
              {" "}
              <span className="font-semibold">{campus?.name}</span> -{" "}
              {school.name}
            </p>
          </div>
          <TabList
            className={`flex flex-wrap gap-1 w-full bg-white`}
          >
            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 0 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Overview
              </button>
            </Tab>
            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 1 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Students
              </button>
            </Tab>

            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 2 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Teachers
              </button>
            </Tab>
            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 3 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Result Pins
              </button>
            </Tab>

            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 4 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center text-sm py-1 rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Settings
              </button>
            </Tab>
          </TabList>
        </div>
        {school && (
          <div className="p-2 pt-10">
            <TabPanel>
              <AdminOverview />
            </TabPanel>
            {campus && (
              <>
              <TabPanel>
                <Students students={campus.students} campus={campus}></Students>
              </TabPanel>
           
            <TabPanel>
              <Teachers teachers={campus.teachers} school={school}/>
            </TabPanel>
            <TabPanel>
            <ResultPins campus={campus} />
            </TabPanel>
              </>
             )}
            <TabPanel>
              <CampusSettings campus={campus} school={school} />
            </TabPanel>
          </div>
        )}
      </Tabs>
    </div>
  );
}

export default Campus;
