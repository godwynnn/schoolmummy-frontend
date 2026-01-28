import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ThemeProvider as MTThemeProvider } from "@material-tailwind/react";
import { ThemeProvider } from "@mui/material/styles";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Provider } from "react-redux";

import { customMTTheme } from "../components/CustomMTTheme.js";
import { customTheme } from "../components/CustomMUITheme";
import { ConfirmContextProvider } from "../contexts/ConfirmDialogContext.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import { NavContextProvider } from "../contexts/NavContext.jsx";
import PageLoadingContextProvider from "../contexts/PageLoadingContext.jsx";
import { PlanContextProvider } from "../contexts/PlanContext.jsx";
import { SnackBarContextProvider } from "../contexts/SnackBarContext.jsx";
import { TokenContextProvider } from "../contexts/TokenContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";

import App from "./App.jsx";
import Persist from "./persist.jsx";
import { store } from "./store/store.js";

// ---- PWA registration ----
import { registerSW } from "virtual:pwa-register";

const updateSW = registerSW({
  onOfflineReady() {
    console.log("SchoolMummy is ready to work offline");
  },
  onNeedRefresh() {
    console.log("New version available!");
    // Optionally show a toast here to refresh
  },
});

const GOOGLE_KEY = import.meta.env.VITE_APP_GOOGLE_KEY;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_KEY}>
      <Provider store={store}>
        <Persist>
          <LoadingContextProvider>
            <TokenContextProvider>
              <UserContextProvider>
                <PlanContextProvider>
                  <NavContextProvider>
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
                  </NavContextProvider>
                </PlanContextProvider>
              </UserContextProvider>
            </TokenContextProvider>
          </LoadingContextProvider>
        </Persist>
      </Provider>
    </GoogleOAuthProvider>
  </StrictMode>,
);
