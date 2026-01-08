import "react-toastify/dist/ReactToastify.css";
import { ClassesContextProvider } from "../contexts/ClassesContext";
import { StatusesContextProvider } from "../contexts/community/StatusesContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { SessionsContextProvider } from "../contexts/SessionsContext";
import { CampusesContextProvider } from "../contexts/sms/schools/CampusesContext";
import { DashboardContextProvider } from "../contexts/sms/schools/DashboardContext";
import { SchoolsContextProvider } from "../contexts/sms/schools/schoolsContext";
import { TeachersContextProvider } from "../contexts/sms/schools/TeacherSchoolProfilesContext";
import { SubjectsContextProvider } from "../contexts/SubjectsContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import { TeacherSchoolProfilesContextProvider } from "../contexts/teacher/TeacherSchoolProfilesContext";
import { TermsContextProvider } from "../contexts/TermsContext";
import BusinessLayout from "./BusinessLayout";

export function BusinessLayoutWrapper() {
  return (
    <>
      <SchoolsContextProvider>
        <TeachersContextProvider>
          <TeacherSchoolProfilesContextProvider>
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
          </TeacherSchoolProfilesContextProvider>
        </TeachersContextProvider>
      </SchoolsContextProvider>
    </>
  );
}
