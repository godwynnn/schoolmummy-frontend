import React, { useEffect, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import { TrashIcon } from "@heroicons/react/20/solid";
import LinkButton from "../../components/LinkButton";
import TeacherProfile from "../../components/admin/TeacherProfile";
import { UseTeachersContext } from "../../contexts/admin/TeachersContext";
import CircularLoading from "../../components/CircularLoading";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import useResizeObserver from "use-resize-observer";

function Teacher() {
  const { schools } = useSchoolsContext();
  const { campuses } = UseCampusesContext();
  const { teachers } = UseTeachersContext();
  const [school, setSchool] = useState(false);
  const [teacherCampuses, setTeacherCampuses] = useState(false);
  const [teacherClasses, setTeacherClasses] = useState(false);
  const [teacher, setTeacher] = useState(false);
  const params = useParams();
  const teacherId = params.id;
  const schoolId = params.sid;

  useEffect(() => {
    if (teachers) {
      setTeacher(
        (_) => teachers.filter((teacher) => teacher.id == teacherId)[0]
      );
    }
  }, [schools, school, teacherId]);

  useEffect(() => {
    if (teacher) {
      setTeacherCampuses((_) =>
        teacher?.campus_profiles.map((campus) => campus)
      );
    }
  }, [teacher, campuses]);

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
    if (schools && teacher) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schools, teacher]);
  const { ref, width, height } = useResizeObserver();
  const [activeTab, setActiveTab] = useState(0);




  return (
    <div className="relative container" ref={ref}>
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative`}
        style={{
          width: width,
        }}
      >
        <div
          className={`flex flex-col justify-center p-5 rounded-t-4xl z-10 bg-white border-b border-b-gray-200`}
          // style={{
          //   width: width,
          // }}
        >
          <div className="container pb-3 ">
            <p className="text-lg">
            Teacher
            </p>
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
                Overview
              </button>
            </Tab>
            {/* <Tab>
              <button
                type="button"
                className={`${
                  activeTab == 1 ? "bg-black text-white" : ""
                } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-5 hover:bg-gray-100 hover:text-black group text-black`}
              >
                Campuses
              </button>
            </Tab> */}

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
          <div className="p-2 pt-10 ">
            <TabPanel></TabPanel>

            <TabPanel>
              {teacher ? (
                <div className="my-10 bg-white rounded-lg p-5">
                  <TeacherProfile
                    teacher={teacher}
                    teacherCampuses={teacherCampuses}
                    school={school}
                    schools={schools}
                  />
                </div>
              ) : (
                <CircularLoading />
              )}
            </TabPanel>
          </div>
        )}
      </Tabs>
    </div>
  );
}

export default Teacher;
