import "react-toastify/dist/ReactToastify.css";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { CampusesContextProvider } from "../contexts/business/schools/CampusesContext";
import { ClassesContextProvider } from "../contexts/business/schools/ClassesContext";
import { DashboardContextProvider } from "../contexts/business/schools/DashboardContext";
import { TeachersContextProvider } from "../contexts/business/schools/TeacherSchoolProfilesContext";
import { SchoolsContextProvider } from "../contexts/business/schools/schoolsContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import CBTLayout from "./CBTLayout";


function CBTWrapper() {
  return (
    <>
      <SchoolsContextProvider>
          <ClassesContextProvider>
            <TeachersContextProvider>
              <TeacherProfilesContextProvider>
                <CampusesContextProvider>
                  <DashboardContextProvider>
                    <InvoicesContextProvider>
                      <PlanContextProvider>
                        <CBTLayout />
                      </PlanContextProvider>
                    </InvoicesContextProvider>
                  </DashboardContextProvider>
                </CampusesContextProvider>
              </TeacherProfilesContextProvider>
            </TeachersContextProvider>
          </ClassesContextProvider>
      </SchoolsContextProvider>
    </>
  );
}

export default CBTWrapper;
