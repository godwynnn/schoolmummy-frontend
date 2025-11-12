import "react-toastify/dist/ReactToastify.css";
import { ClassesContextProvider } from "../contexts/ClassesContext";
import { StatusesContextProvider } from "../contexts/community/StatusesContext";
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
import BusinessLayout from "./BusinessLayout";

export function BusinessLayoutWrapper() {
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
                            <StatusesContextProvider>

                      <DashboardContextProvider>
                        <InvoicesContextProvider>
                          <PlanContextProvider>
                            <BusinessLayout />
                          </PlanContextProvider>
                        </InvoicesContextProvider>
                      </DashboardContextProvider>
                      </StatusesContextProvider>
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
