import "react-toastify/dist/ReactToastify.css";
import { ClassesContextProvider } from "../contexts/ClassesContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { CampusesContextProvider } from "../contexts/school/CampusesContext";
import { DashboardContextProvider } from "../contexts/school/DashboardContext";
import { SchoolProfilesContextProvider } from "../contexts/school/SchoolProfilesContext";
import { TeachersContextProvider } from "../contexts/school/TeacherSchoolProfilesContext";
import { SessionsContextProvider } from "../contexts/SessionsContext";
import { SubjectsContextProvider } from "../contexts/SubjectsContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import { TermsContextProvider } from "../contexts/TermsContext";
import SchoolLayout from "./SchoolLayout";

export function SchoolWrapper() {
  return (
    <>
      <SchoolProfilesContextProvider>
        <TeachersContextProvider>
          <TeacherProfilesContextProvider>
              <SessionsContextProvider>
            <ClassesContextProvider>
                <TermsContextProvider>
                  <SubjectsContextProvider>
                    <CampusesContextProvider>
                      <DashboardContextProvider>
                        <InvoicesContextProvider>
                          <PlanContextProvider>
                            <SchoolLayout />
                          </PlanContextProvider>
                        </InvoicesContextProvider>
                      </DashboardContextProvider>
                    </CampusesContextProvider>
                  </SubjectsContextProvider>
                </TermsContextProvider>
            </ClassesContextProvider>
              </SessionsContextProvider>
          </TeacherProfilesContextProvider>
        </TeachersContextProvider>
      </SchoolProfilesContextProvider>
    </>
  );
}
