import React, { useEffect, useRef, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Students from "../../components/admin/Students";
import AdminOverview from "../../components/admin/AdminOverview";
import Campuses from "../../components/admin/Campuses";
import LinkButton from "../../components/LinkButton";
import SchoolSettings from "../../components/admin/SchoolSettings";
import Teachers from "../../components/admin/Teachers";
import CircularLoading from "../../components/CircularLoading";
import { useTeacherSchoolProfilesContext } from "../../contexts/admin/TeacherSchoolProfilesContext";

function School() {
  const { ref, width, height } = useResizeObserver();
  const { schools } = useSchoolsContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.id;
  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schools]);
  const [activeTab, setActiveTab] = useState(0);

  document.title = `${school?.name || ""} - SchoolMummy`;
  return (
    <div className="relative md:p-5 p-3">
      {school ? (
        <>
          <div className="">
            <span className="text-2xl font-semibold">School</span>
          </div>
          <div className="container pb-3 ">
            <p className="text-lg">{school.name}</p>
          </div>
          <Tabs
            onSelect={(index) => setActiveTab(() => index)}
            className={`flex flex-col relative`}
            // style={{
            //   width: width,
            // }}
          >
            <div
              className={`flex flex-col justify-center rounded-t-4xl bg-white border-b-gray-200`}
              // style={{
              //   width: width,
              // }}
            >
              <>
                <TabList
                  className={`flex flex-wrap md:gap-2 gap-1 w-full bg-white`}
                >
                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 0 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex text-sm py-1 flex-col items-center rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Overview
                    </button>
                  </Tab>
                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 1 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex text-sm py-1 flex-col items-center rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Students
                    </button>
                  </Tab>

                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 2 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex text-sm py-1 flex-col items-center rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Teachers
                    </button>
                  </Tab>

                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 3 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex text-sm py-1 flex-col items-center rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Campuses
                    </button>
                  </Tab>
                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 4 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex text-sm py-1 flex-col items-center rounded-full justify-center px-3 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Settings
                    </button>
                  </Tab>
                </TabList>
                <div className="pt-10">
                  <TabPanel>
                    <AdminOverview
                      students_count={school?.students?.length}
                      teachers_count={school?.teacherProfiles?.length}
                    />
                  </TabPanel>
                  <TabPanel>
                    <Students students={school.students}></Students>
                  </TabPanel>
                  <TabPanel>
                    <Teachers teachers={teacherSchoolProfiles.filter((teacherSchoolProfile,_)=>teacherSchoolProfile.school == schoolId)} school={school} />
                  </TabPanel>
                  <TabPanel>
                    {school.campuses?.length > 0 ? (
                      <>
                        <div className="w-full">
                          <LinkButton
                            text={"Add campus"}
                            to={`/sms/admin/school/add-campus/${school?.id}`}
                          />
                        </div>
                        <div className="mt-5">
                          {" "}
                          <Campuses campuses={school.campuses}></Campuses>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex flex-col items-center">
                          <div>No campus added</div>
                          <LinkButton
                            text={"Add campus"}
                            to={`/sms/admin/school/add-campus/${school.id}`}
                            className={"mt-5"}
                          />
                        </div>
                      </>
                    )}
                  </TabPanel>
                  <TabPanel>
                    <SchoolSettings school={school} />
                  </TabPanel>
                </div>
              </>
            </div>
          </Tabs>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default School;
