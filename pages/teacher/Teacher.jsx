import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TeacherProfile from "../../components/teacher/TeacherProfile";
import CircularLoading from "../../components/CircularLoading";
import useResizeObserver from "use-resize-observer";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

function Teacher() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const [teacherCampusProfile, setTeacherCampusProfile] = useState(null);
  const params = useParams();
  const teacherId = params.id;
  const campusId = params.cid;
  document.title = `${teacherCampusProfile?.teacher.user?.first_name} ${teacherCampusProfile?.teacher.user?.last_name} - SchoolMummy`
  useEffect(() => {
    GET({
      url: "/teacher/teacher-profile",
      params: { campus_id: campusId, teacher_id: teacherId },
    })
      .then((response) => {
        if (response.status == "success") {
          setTeacherCampusProfile(() => response.profile);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  return (
    <div className="relative container md:p-5 p-3">
      <div className="">
        <p className="text-2xl font-semibold">Teacher</p>
      </div>
      {teacherCampusProfile ? (
        <div className="my-10 bg-white rounded-lg p-5">
          <TeacherProfile
            teacherCampusProfile={teacherCampusProfile}
            teacherCampuses={null}
            school={teacherCampusProfile.school}
            schools={null}
          />
        </div>
      ) : (
        <CircularLoading />
      )}
      {/* <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative`}
      >
        <div
          className={`flex flex-col justify-center p-5 rounded-t-4xl bg-white border-b border-b-gray-200`}
        >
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
                Overview
              </button>
            </Tab>
            <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 1 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Profile
              </button>
            </Tab>

        
          </TabList>
        </div>
        {school && (
          <div className="">
            <TabPanel></TabPanel>

            <TabPanel>

            </TabPanel>
          </div>
        )}
      </Tabs> */}
    </div>
  );
}

export default Teacher;
