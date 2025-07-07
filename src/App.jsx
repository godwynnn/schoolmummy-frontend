import "./index.css";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import ComingSoon from "../pages/ComingSoon";
import Onboarding from "../layouts/Onboarding";
import Spinner from "../components/Spinner";
import { ToastContainer } from "react-toastify";
import AdminRoutes from "../routes/AdminRoutes";
import ConfirmDialog from "../components/ConfirmDialog";
import TeacherRoutes from "../routes/TeacherRoutes";
import ModalDialog from "../components/ModalDialog";
import OnBoard from "../pages/onBoard";
import ProfileRoutes from "../routes/ProfileRoutes";
import AuthRoutes from "../routes/AuthRoutes";
import PaymentRoutes from "../routes/PaymentRoutes";
import StudentRoutes from "../routes/StudentRoutes";
import Privacy from "../pages/Privacy";
import PageNotFound from "../pages/PageNotFound";
import GeneralLayout from "../layouts/GeneralLayout";
import Terms from "../pages/Terms";
import AccountRoutes from "../routes/AccountRoutes";
import useResizeObserver from "use-resize-observer";
import GameRoutes from "../routes/GameRoutes";
import Upgrade from "../pages/account/Upgrade";
import TeacherJobRoutes from "../routes/TeacherJobRoutes";
import AdminJobRoutes from "../routes/AdminJobRoute";
import TeacherProfile from "../pages/job/TeacherProfile";
import { useUserContext } from "../contexts/UserContext";
import Authenticator from "../layouts/Authenticator";
import AdminLayoutWrapper from "../layouts/AdminLayoutWrapper";
import TeacherLayoutWrapper from "../layouts/TeacherLayoutWrapper";
import JobRoutes from "../routes/JobRoutes";
import AllUserLayout from "../layouts/AllUserLayout";
import CommunityRoutes from "../routes/CommunityRoutes";
import CustomSnackBar from "../components/CustomSnackBar";
import { useEffect } from "react";
import { GET } from "../utils/request";

function App() {
  const { user } = useUserContext();
  setInterval(() => {
    GET({ url: "/auth/set-csrf" });
  }, 10 * 60 * 1000);

  
  useEffect(() => {
    GET({ url: "/auth/set-csrf" });
  }, []);
  return (
    <div className="">
      <div className="">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Onboarding />}>
              <Route index element={<OnBoard />} />
              <Route path="comingsoon" element={<ComingSoon />} />
              <Route path="upgrade" element={<Upgrade />} />
              <Route
                path="*"
                element={
                  <GeneralLayout>
                    <PageNotFound />
                  </GeneralLayout>
                }
              />
            </Route>
            {/* {user != null && (
              <Route
                path="/"
                element={
                  <Authenticator
                    element={
                      user.is_admin ? (
                        <AdminLayoutWrapper />
                      ) : (
                        <TeacherLayoutWrapper />
                      )
                    }
                  />
                }
              >
                <Route path=":username" element={<TeacherProfile />} />
              </Route>
            )} */}
            <Route
              path="/"
              element={
                user ? (
                  user?.is_admin ? (
                    <AdminLayoutWrapper />
                  ) : (
                    <TeacherLayoutWrapper />
                  )
                ) : (
                  <AllUserLayout />
                )
              }
            >
              <Route path=":username" element={<TeacherProfile />} />
            </Route>
            <Route path="/" element={<GeneralLayout />}>
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
            </Route>

            {AccountRoutes}
            {AdminRoutes}
            {AdminJobRoutes}
            {AdminJobRoutes}
            {JobRoutes}
            {CommunityRoutes}
            {TeacherRoutes}
            {TeacherJobRoutes}
            {GameRoutes}
            {AuthRoutes}
            {PaymentRoutes}
            {StudentRoutes}
          </Routes>
          <ConfirmDialog />
          <ToastContainer />

          <ModalDialog />
          <CustomSnackBar />
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
