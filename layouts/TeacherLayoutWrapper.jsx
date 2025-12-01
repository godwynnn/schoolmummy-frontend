import "react-toastify/dist/ReactToastify.css";
import { SchoolsContextProvider } from "../contexts/teacher/SchoolsContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import TeacherLayout from "./TeacherLayout";

function TeacherLayoutWrapper() {
  return (
    <>

        {/* <TeacherPlanContextProvider> */}
              {/* <StudentsContextProvider> */}
                {/* <CampusesContextProvider> */}
            <SchoolsContextProvider>
                  <TeacherProfilesContextProvider>
                    <TeacherLayout></TeacherLayout>
                  </TeacherProfilesContextProvider>
            </SchoolsContextProvider>
                {/* </CampusesContextProvider> */}
              {/* </StudentsContextProvider> */}
        {/* </TeacherPlanContextProvider> */}
    </>
  );
}

export default TeacherLayoutWrapper;
