import "react-toastify/dist/ReactToastify.css";
import { ClassesContextProvider } from "../contexts/ClassesContext";
import { StatusesContextProvider } from "../contexts/community/StatusesContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { ApplicationsContextProvider } from "../contexts/job/ApplicationsContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { SessionsContextProvider } from "../contexts/SessionsContext";
import { CampusesContextProvider } from "../contexts/sms/schools/CampusesContext";
import { DashboardContextProvider } from "../contexts/sms/schools/DashboardContext";
import { SchoolsContextProvider } from "../contexts/sms/schools/schoolsContext";
import { TeachersContextProvider } from "../contexts/sms/schools/TeacherSchoolProfilesContext";
import { ClassroomContextProvider } from "../contexts/student/ClassroomsContext";
import { ReportsContextProvider } from "../contexts/student/ReportContext";
import { SubjectsContextProvider } from "../contexts/SubjectsContext";
import { TeacherClassProfilesContextProvider } from "../contexts/teacher/TeacherClassProfilesContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import { TeacherSchoolProfilesContextProvider } from "../contexts/teacher/TeacherSchoolProfilesContext";
import { TermsContextProvider } from "../contexts/TermsContext";
import MainLayout from "./MainLayout";

export function MainLayoutWrapper({ rightSidebarComponents }) {
  return (
    <>
      <SchoolsContextProvider>
        <ReportsContextProvider>
          <ClassroomContextProvider>
            <ApplicationsContextProvider>
              <TeachersContextProvider>
                <TeacherSchoolProfilesContextProvider>
                  <TeacherClassProfilesContextProvider>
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
                                        <MainLayout
                                          rightSidebarComponent={
                                            rightSidebarComponents
                                          }
                                        />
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
                  </TeacherClassProfilesContextProvider>
                </TeacherSchoolProfilesContextProvider>
              </TeachersContextProvider>
            </ApplicationsContextProvider>
          </ClassroomContextProvider>
        </ReportsContextProvider>
      </SchoolsContextProvider>
    </>
  );
}
