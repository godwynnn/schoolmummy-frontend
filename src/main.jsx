import { ThemeProvider as MTThemeProvider } from "@material-tailwind/react";
import { ThemeProvider } from "@mui/material";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { customMTTheme } from "../components/CustomMTTheme.js";
import { customTheme } from "../components/CustomMUITheme";
import { ClassesContextProvider } from "../contexts/ClassesContext.jsx";
import { ConfirmContextProvider } from "../contexts/ConfirmDialogContext.jsx";
import { DashboardContextProvider } from "../contexts/DashboardContext.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import { NavContextProvider } from "../contexts/NavContext.jsx";
import { SemestersContextProvider } from "../contexts/SemestersContext.jsx";
import { SessionsContextProvider } from "../contexts/SessionsContext.jsx";
import { SnackBarContextProvider } from "../contexts/SnackBarContext.jsx";
import { SubjectsContextProvider } from "../contexts/SubjectsContext.jsx";
import { TermsContextProvider } from "../contexts/TermsContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContextProvider>
      <DashboardContextProvider>
        <TermsContextProvider>
          <SubjectsContextProvider>
            <ClassesContextProvider>
              <SessionsContextProvider>
                <SemestersContextProvider>
                <ConfirmContextProvider>
                  <SnackBarContextProvider>
                    <ModalContextProvider>
                      <LoadingContextProvider>
                        <NavContextProvider>
                          <MTThemeProvider value={customMTTheme}>
                            <ThemeProvider theme={customTheme}>
                              <App />
                            </ThemeProvider>
                          </MTThemeProvider>
                        </NavContextProvider>
                      </LoadingContextProvider>
                    </ModalContextProvider>
                  </SnackBarContextProvider>
                </ConfirmContextProvider>
                </SemestersContextProvider>
              </SessionsContextProvider>
            </ClassesContextProvider>
          </SubjectsContextProvider>
        </TermsContextProvider>
      </DashboardContextProvider>
    </UserContextProvider>
  </StrictMode>
);
