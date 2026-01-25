import { Provider } from "react-redux";
import AIChatContextProvider from "../../contexts/ai/AIChatContext.jsx";
import { ClassesContextProvider } from "../../contexts/ClassesContext.jsx";
import { StatusesContextProvider } from "../../contexts/community/StatusesContext";
import { DashboardContextProvider } from "../../contexts/DashboardContext.jsx";
import { InvoicesContextProvider } from "../../contexts/InvoicesContext.jsx";
import { ApplicationsContextProvider } from "../../contexts/job/ApplicationsContext";
import { NavContextProvider } from "../../contexts/NavContext.jsx";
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
import { TokenContextProvider } from "../../contexts/TokenContext.jsx";

const GOOGLE_KEY = import.meta.env.VITE_APP_GOOGLE_KEY;

import { GoogleOAuthProvider } from "@react-oauth/google";
import { Outlet } from "react-router-dom";
import Persist from "../../src/persist.jsx";
import { store } from "../../src/store/store.js";
export default function AppProviders() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_KEY}>
      <Provider store={store}>
        <Persist>
          <TokenContextProvider>
            <TestTypesContextProvider>
              <SchoolsContextProvider>
                <StudentSchoolsContextProvider>
                  <DashboardContextProvider>
                    <InvoicesContextProvider>
                      <SubjectsContextProvider>
                        <ClassesContextProvider>
                          <SessionsContextProvider>
                            <NavContextProvider>
                              <AIChatContextProvider>
                                <ClassroomContextProvider>
                                  <StudentMockTestsContextProvider>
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
                                  </StudentMockTestsContextProvider>
                                </ClassroomContextProvider>
                              </AIChatContextProvider>
                            </NavContextProvider>
                          </SessionsContextProvider>
                        </ClassesContextProvider>
                      </SubjectsContextProvider>
                    </InvoicesContextProvider>
                  </DashboardContextProvider>
                </StudentSchoolsContextProvider>
              </SchoolsContextProvider>
            </TestTypesContextProvider>
          </TokenContextProvider>
        </Persist>
      </Provider>
    </GoogleOAuthProvider>
  );
}
