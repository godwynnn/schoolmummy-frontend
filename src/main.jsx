import { ThemeProvider as MTThemeProvider } from "@material-tailwind/react";
import { ThemeProvider } from "@mui/material/styles";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { customMTTheme } from "../components/CustomMTTheme.js";
import { customTheme } from "../components/CustomMUITheme";
import AIChatContextProvider from "../contexts/ai/AIChatContext.jsx";
import { ClassesContextProvider } from "../contexts/ClassesContext.jsx";
import { ConfirmContextProvider } from "../contexts/ConfirmDialogContext.jsx";
import { DashboardContextProvider } from "../contexts/DashboardContext.jsx";
import { InvoicesContextProvider } from "../contexts/InvoicesContext.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import { NavContextProvider } from "../contexts/NavContext.jsx";
import PageLoadingContextProvider from "../contexts/PageLoadingContext.jsx";
import { PlanContextProvider } from "../contexts/PlanContext.jsx";
import { SessionsContextProvider } from "../contexts/SessionsContext.jsx";
import { ClassroomContextProvider } from "../contexts/sms/schools/ClassroomsContext.jsx";
import { SchoolsContextProvider } from "../contexts/sms/schools/schoolsContext.jsx";
import { SnackBarContextProvider } from "../contexts/SnackBarContext.jsx";
import { StudentMockTestsContextProvider } from "../contexts/student/StudentMockTestsContext.jsx";
import { StudentSchoolsContextProvider } from "../contexts/student/StudentSchoolsContext.jsx";
import { SubjectsContextProvider } from "../contexts/SubjectsContext.jsx";
import { TestTypesContextProvider } from "../contexts/TestTypesContext.jsx";
import { TokenContextProvider } from "../contexts/TokenContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";
import App from "./App.jsx";
import Persist from "./persist.jsx";
import { store } from "./store/store.js";
const GOOGLE_KEY = import.meta.env.VITE_APP_GOOGLE_KEY;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_KEY}>
      <Provider store={store}>
        <Persist>
          <LoadingContextProvider>
            <PageLoadingContextProvider>
              <UserContextProvider>
                <PlanContextProvider>
                  <TokenContextProvider>
                    <TestTypesContextProvider>
                      <SchoolsContextProvider>
                        <StudentSchoolsContextProvider>
                          <StudentMockTestsContextProvider>
                            <DashboardContextProvider>
                              <InvoicesContextProvider>
                                <SubjectsContextProvider>
                                  <ClassesContextProvider>
                                    <SessionsContextProvider>
                                      <ConfirmContextProvider>
                                        <SnackBarContextProvider>
                                          <ModalContextProvider>
                                            <NavContextProvider>
                                              <AIChatContextProvider>
                                                <ClassroomContextProvider>
                                                  <MTThemeProvider
                                                    value={{
                                                      theme: customMTTheme,
                                                      mode: "light", // ← this is what disables dark mode
                                                    }}
                                                  >
                                                    <ThemeProvider
                                                      theme={customTheme}
                                                    >
                                                      <App />
                                                    </ThemeProvider>
                                                  </MTThemeProvider>
                                                </ClassroomContextProvider>
                                              </AIChatContextProvider>
                                            </NavContextProvider>
                                          </ModalContextProvider>
                                        </SnackBarContextProvider>
                                      </ConfirmContextProvider>
                                    </SessionsContextProvider>
                                  </ClassesContextProvider>
                                </SubjectsContextProvider>
                              </InvoicesContextProvider>
                            </DashboardContextProvider>
                          </StudentMockTestsContextProvider>
                        </StudentSchoolsContextProvider>
                      </SchoolsContextProvider>
                    </TestTypesContextProvider>
                  </TokenContextProvider>
                </PlanContextProvider>
              </UserContextProvider>
            </PageLoadingContextProvider>
          </LoadingContextProvider>
        </Persist>
      </Provider>
    </GoogleOAuthProvider>
  </StrictMode>
);
