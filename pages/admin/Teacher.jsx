import React, { useEffect, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import { TrashIcon } from "@heroicons/react/20/solid";
import LinkButton from "../../components/LinkButton";
import TeacherProfile from "../../components/admin/TeacherProfile";
import CircularLoading from "../../components/CircularLoading";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import useResizeObserver from "use-resize-observer";
import { useTeacherSchoolProfilesContext } from "../../contexts/admin/TeacherSchoolProfilesContext";

function Teacher() {
  const { schools } = useSchoolsContext();
  const { campuses } = UseCampusesContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const [teacherCampuses, setTeacherCampuses] = useState(null);
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);
  const [teacherClasses, setTeacherClasses] = useState(null);
  const [teacherProfiles, setTeacherProfiles] = useState(null);
  const params = useParams();
  const teacherId = params.id;
  const schoolId = params.sid;
document.title = `${teacherSchoolProfile?.teacher.user.first_name} ${teacherSchoolProfile?.teacher.user.first_name} - SchoolMummy`
  useEffect(() => {
    if (teacherSchoolProfiles) {
      setTeacherSchoolProfile(
        (_) => teacherSchoolProfiles.filter((profile) => profile.teacher.id == teacherId && profile.school == schoolId)[0]
      );
    }
  }, [teacherSchoolProfiles,schools,schoolId, teacherId]);

  // useEffect(() => {
  //   if (teacher) {
  //     setTeacherCampuses((_) =>
  //       teacher?.campus_profiles.filter((campus) => campus.school == schoolId)
  //     );
  //   }
  // }, [teacher, campuses]);

  console.log(teacherSchoolProfile)

  // useEffect(() => {
  //   if (campuses && teacher) {

  //     setTeacherCampuses((_) =>
  //       teacher?.campus_profiles.map(
  //         (teacherCampus) => teacherCampus.is_admin ?
  //        ({...campuses.filter((campus) => teacherCampus.campus == campus.id)[0],is_admin:true }) :
  //        ({...campuses.filter((campus) => teacherCampus.campus == campus.id)[0],is_admin:false }) )

  //     );
  //   }
  // }, [teacher, campuses]);

  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schools]);

  const { ref, width, height } = useResizeObserver();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative  md:p-5 p-3" ref={ref}>
      <div className="">
        <p className="text-2xl font-semibold">Teacher</p>
      </div>
      {teacherSchoolProfiles && school && schools ? (
        <div className="">
          <TeacherProfile
            teacherSchoolProfile={teacherSchoolProfile}
            teacherCampuses={teacherCampuses}
            school={school}
            schools={schools}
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
