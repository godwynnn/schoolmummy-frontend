import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import ConfirmDialog from "../components/ConfirmDialog";
import CustomSnackBar from "../components/CustomSnackBar";
import ModalDialog from "../components/ModalDialog";
import PageLoader from "../components/PageLoader";
import { useUserContext } from "../contexts/UserContext";
import GeneralLayout from "../layouts/GeneralLayout";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import Onboarding from "../layouts/Onboarding";
import ComingSoon from "../pages/ComingSoon";
import OnboardNextStep from "../pages/OnboardNextStep";
import PageNotFound from "../pages/PageNotFound";
import Privacy from "../pages/Privacy";
import Terms from "../pages/Terms";
import AccountRoutes from "../routes/AccountRoutes";
import AdminJobRoutes from "../routes/AdminJobRoute";
import AuthRoutes from "../routes/AuthRoutes";
import { BaseRoutes } from "../routes/BaseRoutes";
import CommunityRoutes from "../routes/CommunityRoutes";
import { DashboardRoutes } from "../routes/DashboardRoutes";
import GameRoutes from "../routes/GameRoutes";
import JobRoutes from "../routes/JobRoutes";
import { ParentRoutes } from "../routes/ParentRoutes";
import { PartnersRoutes } from "../routes/PartnersRoutes";
import PaymentRoutes from "../routes/PaymentRoutes";
import ProfileRoutes from "../routes/ProfileRoutes";
import { SchoolRoutes } from "../routes/SchoolRoutes";
import BusinessRoutes from "../routes/sms/BusinessRoutes";
import StudentClassroomRoutes from "../routes/StudentClassroomRoutes";
import StudentRoutes from "../routes/StudentRoutes";
import TeacherJobRoutes from "../routes/TeacherJobRoutes";
import TeacherRoutes from "../routes/TeacherRoutes";
import { GET } from "../utils/request";
import "./index.css";

function App() {
  const { user } = useUserContext();

  useEffect(() => {
    // function to fetch csrf
    if(!user) return
    const fetchCSRF = async () => {
      const response = await GET({ url: "/auth/set-csrf" });
      if (response.csrftoken) {
        localStorage.setItem("csrfToken", response.csrftoken);
      }
    };
    document.documentElement.classList.remove("dark");

    // call once on mount
    fetchCSRF();

    // refresh every 20 minutes
    const interval = setInterval(fetchCSRF, 20 * 60 * 1000);

    // cleanup on unmount
    return () => clearInterval(interval);
  }, [user]);

  return (
    <div className="">
      <div className="">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Onboarding />}>
              <Route path="comingsoon" element={<ComingSoon />} />
              <Route path="/" element={<GeneralLayout />}>
                <Route path="privacy" element={<Privacy />} />
                <Route path="terms" element={<Terms />} />
                <Route path="welcome" element={<OnboardNextStep />} />
              </Route>
              <Route path="/" element={<MainLayoutWrapper />}>
                <Route path="*" element={<PageNotFound />} />
              </Route>
              {AccountRoutes}
              {SchoolRoutes}
              {BusinessRoutes}
              {StudentClassroomRoutes}
              {AdminJobRoutes}
              {JobRoutes}
              {CommunityRoutes}
              {PartnersRoutes}
              {TeacherJobRoutes}
              {DashboardRoutes}
              {ProfileRoutes}
              {GameRoutes}
              {AuthRoutes}
              {BaseRoutes}
              {/* {AIRoutes} */}
              {PaymentRoutes}
              {StudentRoutes}
              {TeacherRoutes}
              {ParentRoutes}
            </Route>
          </Routes>

          <ConfirmDialog />
          <ToastContainer />
          <Toaster position="top-center" />
          <ModalDialog />
          <CustomSnackBar />
          <PageLoader />
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
