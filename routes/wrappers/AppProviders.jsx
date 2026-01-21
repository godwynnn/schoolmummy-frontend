import { Provider } from "react-redux";
import AIChatContextProvider from "../../contexts/ai/AIChatContext.jsx";
import { ClassesContextProvider } from "../../contexts/ClassesContext.jsx";
import { DashboardContextProvider } from "../../contexts/DashboardContext.jsx";
import { InvoicesContextProvider } from "../../contexts/InvoicesContext.jsx";
import { NavContextProvider } from "../../contexts/NavContext.jsx";
import { SessionsContextProvider } from "../../contexts/SessionsContext.jsx";
import { ClassroomContextProvider } from "../../contexts/sms/schools/ClassroomsContext.jsx";
import { SchoolsContextProvider } from "../../contexts/sms/schools/schoolsContext.jsx";
import { StudentMockTestsContextProvider } from "../../contexts/student/StudentMockTestsContext.jsx";
import { StudentSchoolsContextProvider } from "../../contexts/student/StudentSchoolsContext.jsx";
import { SubjectsContextProvider } from "../../contexts/SubjectsContext.jsx";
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
                                    <Outlet />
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
