import "./index.css";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import ComingSoon from "../pages/ComingSoon";
import Onboarding from "../layouts/Onboarding";
import { ToastContainer } from "react-toastify";
import ConfirmDialog from "../components/ConfirmDialog";
import TeacherRoutes from "../routes/TeacherRoutes";
import ModalDialog from "../components/ModalDialog";
import OnBoard from "../pages/onBoard";
import AuthRoutes from "../routes/AuthRoutes";
import PaymentRoutes from "../routes/PaymentRoutes";
import StudentRoutes from "../routes/StudentRoutes";
import Privacy from "../pages/Privacy";
import PageNotFound from "../pages/PageNotFound";
import GeneralLayout from "../layouts/GeneralLayout";
import Terms from "../pages/Terms";
import AccountRoutes from "../routes/AccountRoutes";
import GameRoutes from "../routes/GameRoutes";
import Upgrade from "../pages/account/Upgrade";
import TeacherJobRoutes from "../routes/TeacherJobRoutes";
import AdminJobRoutes from "../routes/AdminJobRoute";
import TeacherProfile from "../pages/job/TeacherProfile";
import { useUserContext } from "../contexts/UserContext";
import TeacherLayoutWrapper from "../layouts/TeacherLayoutWrapper";
import JobRoutes from "../routes/JobRoutes";
import AllUserLayout from "../layouts/AllUserLayout";
import CommunityRoutes from "../routes/CommunityRoutes";
import CustomSnackBar from "../components/CustomSnackBar";
import { useEffect } from "react";
import { GET } from "../utils/request";
import Authenticator from "../layouts/Authenticator";
import MainLayoutWrapper from "../layouts/MainLayoutWrapper";
import StudentLayout from "../layouts/StudentLayout";
import MainRoutes from "../routes/MainRoutes";
import ClassroomRoutes from "../routes/ClassroomRoutes";
import CBTRoutes from "../routes/CBTRoutes";

function App() {
  const { user } = useUserContext();

  useEffect(() => {
    // function to fetch csrf
    const fetchCSRF = async () => {
      const response = await GET({ url: "/auth/set-csrf" });
      if (response.csrftoken) {
        localStorage.setItem("csrfToken", response.csrftoken);
      }
    };

    // call once on mount
    fetchCSRF();

    // refresh every 20 minutes
    const interval = setInterval(fetchCSRF, 20 * 60 * 1000);

    // cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="">
      <div className="">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Onboarding />}>
              <Route index element={<OnBoard />} />
              <Route path="comingsoon" element={<ComingSoon />} />
              <Route
                path="*"
                element={
                  <GeneralLayout>
                    <PageNotFound />
                  </GeneralLayout>
                }
              />
            </Route>

            <Route
              path="/"
              element={
                user ? (
                  !user?.is_student ? (
                    <MainLayoutWrapper />
                  ) : (
                    <StudentLayout />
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
            {MainRoutes}
            {ClassroomRoutes}
            {AdminJobRoutes}
            {JobRoutes}
            {CommunityRoutes}
            {TeacherJobRoutes}
            {GameRoutes}
            {AuthRoutes}
            {CBTRoutes}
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
