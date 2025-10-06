import "react-toastify/dist/ReactToastify.css";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { CampusesContextProvider } from "../contexts/school/CampusesContext";
import { ClassesContextProvider } from "../contexts/school/ClassesContext";
import { DashboardContextProvider } from "../contexts/school/DashboardContext";
import { SchoolProfilesContextProvider } from "../contexts/school/SchoolProfilesContext";
import { TeachersContextProvider } from "../contexts/school/TeacherSchoolProfilesContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import CBTLayout from "./CBTLayout";


function CBTWrapper() {
  return (
    <>
      <SchoolProfilesContextProvider>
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
      </SchoolProfilesContextProvider>
    </>
  );
}

export default CBTWrapper;
