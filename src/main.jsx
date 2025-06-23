import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";
import { ConfirmContextProvider } from "../contexts/ConfirmDialogContext.jsx";
import { SubjectsContextProvider } from "../contexts/SubjectsContext.jsx";
import { TermsContextProvider } from "../contexts/TermsContext.jsx";
import { SectionsContextProvider } from "../contexts/admin/SectionsContext.jsx";
import { PlanContextProvider } from "../contexts/PlanContext.jsx";
import { InvoicesContextProvider } from "../contexts/InvoicesContext.jsx";
import { DashboardContextProvider } from "../contexts/DashboardContext.jsx";
import { ClassesContextProvider } from "../contexts/ClassesContext.jsx";
import { NavContextProvider } from "../contexts/NavContext.jsx";
import { JobsContextProvider } from "../contexts/job/JobsContext.jsx";
import { SnackBarContextProvider } from "../contexts/SnackBarContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContextProvider>
      <JobsContextProvider>
        <DashboardContextProvider>
          <TermsContextProvider>
            <SubjectsContextProvider>
              <ClassesContextProvider>
                <InvoicesContextProvider>
                  <SubjectsContextProvider>
                    <PlanContextProvider>
                      <SectionsContextProvider>
                        <ConfirmContextProvider>
                          <SnackBarContextProvider>
                            <ModalContextProvider>
                              <LoadingContextProvider>
                                <NavContextProvider>
                                  <App />
                                </NavContextProvider>
                              </LoadingContextProvider>
                            </ModalContextProvider>
                          </SnackBarContextProvider>
                        </ConfirmContextProvider>
                      </SectionsContextProvider>
                    </PlanContextProvider>
                  </SubjectsContextProvider>
                </InvoicesContextProvider>
              </ClassesContextProvider>
            </SubjectsContextProvider>
          </TermsContextProvider>
        </DashboardContextProvider>
      </JobsContextProvider>
    </UserContextProvider>
  </StrictMode>
);
