import "react-toastify/dist/ReactToastify.css";
import { CampusesContextProvider } from "../contexts/business/schools/CampusesContext";
import { DashboardContextProvider } from "../contexts/business/schools/DashboardContext";
import { SchoolsContextProvider } from "../contexts/business/schools/schoolsContext";
import { TeachersContextProvider } from "../contexts/business/schools/TeacherSchoolProfilesContext";
import { ClassesContextProvider } from "../contexts/ClassesContext";
import { StatusesContextProvider } from "../contexts/community/StatusesContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { SessionsContextProvider } from "../contexts/SessionsContext";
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
          </ClassroomContextProvider>
        </ReportsContextProvider>
      </SchoolsContextProvider>
    </>
  );
}
