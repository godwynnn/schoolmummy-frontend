import React, { useEffect, useState } from "react";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useParams } from "react-router-dom";
import TeacherProfile from "../../components/admin/TeacherProfile";
import CircularLoading from "../../components/CircularLoading";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";
import useResizeObserver from "use-resize-observer";
import { submitRequest } from "../../utils/submitRequest";
import { useLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";

function Teacher() {
  const { schoolProfiles } = useSchoolProfilesContext();
  const { campuses } = UseCampusesContext();
  // const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const [teacherCampuses, setTeacherCampuses] = useState(null);
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);
  const [teacherClasses, setTeacherClasses] = useState(null);
  const [teacherProfiles, setTeacherProfiles] = useState(null);
  const params = useParams();
  const teacherId = params.id;
  const schoolId = params.sid;
  document.title = `${teacherSchoolProfile?.user.first_name} ${teacherSchoolProfile?.user.first_name} - SchoolMummy`;
  const { isLoading, setIsLoading } = useLoadingContext();

    useEffect(() => {
      submitRequest({
        url: "/academy/teacher",
        method: "GET",
        params: { teacher_id: teacherId,school_id:schoolId },
        setIsLoading,
        onSuccess: (response) => {
          setTeacherSchoolProfile(() => response.profile);
        },
        onError: (err) => {
          toastMessage("error", err?.error || "Failed to get teacher profiles");
        },
      });
    }, []);
  


  useEffect(() => {
    if (schoolProfiles) {
      setSchool((_) => schoolProfiles.find((school) => school.school.id == schoolId)?.school);
    }
  }, [schoolProfiles]);

  const { ref, width, height } = useResizeObserver();
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div className="relative  md:p-5 p-3" ref={ref}>
      <div className="">
        <p className="text-2xl font-semibold">Teacher</p>
      </div>
      {teacherSchoolProfile && school && schoolProfiles ? (
        <div className="">
          <TeacherProfile
            teacherSchoolProfile={teacherSchoolProfile}
            school={school}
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
