import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import LinkButton from "../../components/LinkButton";
import CampusCard from "../../components/teacher/CampusCard";
import CircularLoading from "../../components/CircularLoading";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

function School() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;
  document.title = `${school?.school?.name || ''}  - SchoolMummy`

  useEffect(() => {
    if (teacherProfiles) {
      setSchool(
        (_) =>
          teacherProfiles.school_profiles.filter(
            (schoolProfile) => schoolProfile.school.id == schoolId
          )[0]
      );
    }
  }, [teacherProfiles]);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="">
      <div className="container pb-3 ">
        <span className="text-xl font-semibold">
          School
        </span>
        <p className="text-2xl">
          <span className="font-semibold">{school?.school?.name}</span>
        </p>
      </div>

      {school ? (
        <div className="w-full flex flex-wrap gap-5 mt-10">
          {school.campuses?.length > 0 ? (
            school.campuses.map((campus) => (
              <CampusCard key={campus.id} campus={campus.campus} />
            ))
          ) : (
            <>
              <div className="flex flex-col items-center">
                <div>No campus found</div>
                <LinkButton
                  text={"Add campus"}
                  to={`/teacher/school/add-campus/${school.id}`}
                  className={"mt-5"}
                />
              </div>
            </>
          )}
        </div>
      ) : (
        <CircularLoading />
      )}

      {/* <div className="relative container" ref={ref}>
        <Tabs
          onSelect={(index) => setActiveTab(() => index)}
          className={`flex flex-col relative`}
          style={{
            width: width,
          }}
        >
          <div
            className={`flex flex-col justify-center p-5 fixed rounded-t-4xl z-10 bg-white border-b border-b-gray-200`}
            style={{
              width: width,
            }}
          >
            <div className="container pb-3 ">
              <p className="text-lg">{school?.school?.name}</p>
            </div>
            <TabList
              className={`flex flex-wrap justify-center md:gap-1 gap-1 w-full bg-white`}
            >
              <Tab>
                <button
                  type="button"
                  className={`${
                    activeTab == 0 ? "bg-black text-white" : ""
                  } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
                >
                  Campuses
                </button>
              </Tab>
              <Tab>
                <button
                  type="button"
                  className={`${
                    activeTab == 1 ? "bg-black text-white" : ""
                  } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
                >
                  Classes
                </button>
              </Tab>
            </TabList>
          </div>
          {school ? (
            <div className="p-10 mt-36 md:mt-32 lg:mt-28">
              <TabPanel>
                <div className="w-full flex flex-wrap gap-2 justify-between">
                  {school.campuses?.length > 0 ? (
                    school.campuses.map((campus) => (
                      <CampusCard campus={campus.campus} />
                    ))
                  ) : (
                    <>
                      <div className="flex flex-col items-center">
                        <div>No campus found</div>
                        <LinkButton
                          text={"Add campus"}
                          to={`/teacher/school/add-campus/${school.id}`}
                          className={"mt-5"}
                        />
                      </div>
                    </>
                  )}
                </div>
              </TabPanel>
              <TabPanel>Classes</TabPanel>
            </div>
          ) : (
            <CircularLoading />
          )}
        </Tabs>
      </div> */}
    </div>
  );
}

export default School;
