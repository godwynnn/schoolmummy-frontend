import AIChatContextProvider from "../../contexts/ai/AIChatContext.jsx";
import { ClassesContextProvider } from "../../contexts/ClassesContext.jsx";
import { StatusesContextProvider } from "../../contexts/community/StatusesContext";
import { DashboardContextProvider } from "../../contexts/DashboardContext.jsx";
import { InvoicesContextProvider } from "../../contexts/InvoicesContext.jsx";
import { ApplicationsContextProvider } from "../../contexts/job/ApplicationsContext";
import { PlanContextProvider } from "../../contexts/PlanContext";
import { SessionsContextProvider } from "../../contexts/SessionsContext.jsx";
import { CampusesContextProvider } from "../../contexts/sms/schools/CampusesContext";
import { ClassroomContextProvider } from "../../contexts/sms/schools/ClassroomsContext.jsx";
import { SchoolsContextProvider } from "../../contexts/sms/schools/schoolsContext.jsx";
import { TeachersContextProvider } from "../../contexts/sms/schools/TeacherSchoolProfilesContext";
import { ClassroomContextProvider as StudentClassroomContextProvider } from "../../contexts/student/ClassroomsContext.jsx";
import { ReportsContextProvider } from "../../contexts/student/ReportContext";
import { StudentMockTestsContextProvider } from "../../contexts/student/StudentMockTestsContext.jsx";
import { StudentSchoolsContextProvider } from "../../contexts/student/StudentSchoolsContext.jsx";
import { SubjectsContextProvider } from "../../contexts/SubjectsContext.jsx";
import { TeacherClassProfilesContextProvider } from "../../contexts/teacher/TeacherClassProfilesContext";
import { TeacherProfilesContextProvider } from "../../contexts/teacher/TeacherProfiles";
import { TeacherSchoolProfilesContextProvider } from "../../contexts/teacher/TeacherSchoolProfilesContext";
import { TermsContextProvider } from "../../contexts/TermsContext";
import { TestTypesContextProvider } from "../../contexts/TestTypesContext.jsx";
import StudentRevisionContextProvider from "../../contexts/student/StudentRevisionContext.jsx";

import { Outlet } from "react-router-dom";
export default function AppProviders() {
  return (
    <TestTypesContextProvider>
      <SchoolsContextProvider>
        <StudentSchoolsContextProvider>
          <DashboardContextProvider>
            <SubjectsContextProvider>
              <ClassesContextProvider>
                <SessionsContextProvider>
                  <AIChatContextProvider>
                    <ClassroomContextProvider>
                      <StudentMockTestsContextProvider>
                      <StudentRevisionContextProvider>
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
                                                        <StudentClassroomContextProvider>
                                                          <PlanContextProvider>
                                                            <Outlet />
                                                          </PlanContextProvider>
                                                        </StudentClassroomContextProvider>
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
                      </StudentRevisionContextProvider>
                      </StudentMockTestsContextProvider>
                    </ClassroomContextProvider>
                  </AIChatContextProvider>
                </SessionsContextProvider>
              </ClassesContextProvider>
            </SubjectsContextProvider>
          </DashboardContextProvider>
        </StudentSchoolsContextProvider>
      </SchoolsContextProvider>
    </TestTypesContextProvider>
  );
}
