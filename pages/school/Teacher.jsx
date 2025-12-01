import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolsContext } from "../../contexts/business/school/schoolsContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import TeacherProfile from "./components/TeacherProfile";

function Teacher() {
  const { schools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const [teacherSchool, setTeacherSchool] = useState(null);
  const params = useParams();
  const teacherId = params.id;
  const schoolId = params.sid;
  document.title = `${teacherSchool?.user.first_name} ${teacherSchool?.user.first_name} - SchoolMummy`;
  const { setIsLoading } = useLoadingContext();

    useEffect(() => {
      submitRequest({
        url: "/academy/teacher-school-profile",
        method: "GET",
        params: { teacher_id: teacherId,school_id:schoolId },
        setIsLoading,
        onSuccess: (response) => {
          setTeacherSchool(() => response.profile);
        },
        onError: (err) => {
          toastMessage("error", err?.error || "Failed to get teacher profiles");
        },
      });
    }, []);
 


  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.find((school) => school.id == schoolId));
    }
  }, [schools]);

  const { ref, width, height } = useResizeObserver();
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div className="relative  md:p-5 p-3" ref={ref}>
      <div className="">
        <p className="text-2xl font-semibold">Teacher</p>
      </div>
      {teacherSchool && school && schools ? (
        <div className="">
          <TeacherProfile
            teacherSchool={teacherSchool}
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
