import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ThemeProvider as MTThemeProvider } from "@material-tailwind/react";
import { ThemeProvider } from "@mui/material/styles";
import { customMTTheme } from "../components/CustomMTTheme.js";
import { customTheme } from "../components/CustomMUITheme";
import { ConfirmContextProvider } from "../contexts/ConfirmDialogContext.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import PageLoadingContextProvider from "../contexts/PageLoadingContext.jsx";
import { PlanContextProvider } from "../contexts/PlanContext.jsx";
import { SnackBarContextProvider } from "../contexts/SnackBarContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LoadingContextProvider>
      <UserContextProvider>
        <PlanContextProvider>
          <ModalContextProvider>
            <ConfirmContextProvider>
              <SnackBarContextProvider>
                <PageLoadingContextProvider>
                  <MTThemeProvider
                    value={{
                      theme: customMTTheme,
                      mode: "light",
                    }}
                  >
                    <ThemeProvider theme={customTheme}>
                      <App />
                    </ThemeProvider>
                  </MTThemeProvider>
                </PageLoadingContextProvider>
              </SnackBarContextProvider>
            </ConfirmContextProvider>
          </ModalContextProvider>
        </PlanContextProvider>
      </UserContextProvider>
    </LoadingContextProvider>
  </StrictMode>,
);
