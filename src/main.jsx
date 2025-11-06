import { ThemeProvider as MTThemeProvider } from "@material-tailwind/react";
import { ThemeProvider } from "@mui/material/styles";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { customMTTheme } from "../components/CustomMTTheme.js";
import { customTheme } from "../components/CustomMUITheme";
import { ClassesContextProvider } from "../contexts/ClassesContext.jsx";
import { ConfirmContextProvider } from "../contexts/ConfirmDialogContext.jsx";
import { DashboardContextProvider } from "../contexts/DashboardContext.jsx";
import { InvoicesContextProvider } from "../contexts/InvoicesContext.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import { NavContextProvider } from "../contexts/NavContext.jsx";
import { SchoolProfilesContextProvider } from "../contexts/school/SchoolProfilesContext.jsx";
import { SessionsContextProvider } from "../contexts/SessionsContext.jsx";
import { SnackBarContextProvider } from "../contexts/SnackBarContext.jsx";
import { SubjectsContextProvider } from "../contexts/SubjectsContext.jsx";
import { TestTypesContextProvider } from "../contexts/TestTypesContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import Persist from "./persist.jsx";
import AIChatContextProvider from "../contexts/ai/AIChatContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <Persist>
        <UserContextProvider>
          <TestTypesContextProvider>
            <SchoolProfilesContextProvider>

              <DashboardContextProvider>
                <InvoicesContextProvider>
                  <SubjectsContextProvider>
                    <ClassesContextProvider>
                      <SessionsContextProvider>
                        <ConfirmContextProvider>
                          <SnackBarContextProvider>
                            <ModalContextProvider>
                              <LoadingContextProvider>
                                <NavContextProvider>
                                  <AIChatContextProvider>
                                  <MTThemeProvider value={customMTTheme}>
                                    <ThemeProvider theme={customTheme}>
                                      <App />
                                    </ThemeProvider>
                                  </MTThemeProvider>
                                  </AIChatContextProvider>
                                </NavContextProvider>
                              </LoadingContextProvider>
                            </ModalContextProvider>
                          </SnackBarContextProvider>
                        </ConfirmContextProvider>
                      </SessionsContextProvider>
                    </ClassesContextProvider>
                  </SubjectsContextProvider>
                </InvoicesContextProvider>
              </DashboardContextProvider>
            </SchoolProfilesContextProvider>
          </TestTypesContextProvider>
        </UserContextProvider>
      </Persist>
    </Provider>
  </StrictMode>
);
