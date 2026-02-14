import { BrowserRouter, Route, Routes } from "react-router-dom";

import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { ToastContainer } from "react-toastify";
import ConfirmDialog from "../components/ConfirmDialog";
import CustomSnackBar from "../components/CustomSnackBar";
import InstallModal from "../components/InstallModal";
import ModalDialog from "../components/ModalDialog";
import PageLoader from "../components/PageLoader";
import { useUserContext } from "../contexts/UserContext";
import Authenticator from "../HOCS/Authenticator";
import { usePWAInstall } from "../Hooks/useInstallPrompt";
import GeneralLayout from "../layouts/GeneralLayout";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import ChoosePlan from "../pages/account/billing/ChoosePlan";
import ComingSoon from "../pages/ComingSoon";
import OnboardNextStep from "../pages/OnboardNextStep";
import PageNotFound from "../pages/PageNotFound";
import Privacy from "../pages/Privacy";
import Terms from "../pages/Terms";
import AccountRoutes from "../routes/AccountRoutes";
import AdminJobRoutes from "../routes/AdminJobRoute";
import { AIRoutes } from "../routes/AIRoutes";
import AuthRoutes from "../routes/AuthRoutes";
import { BaseRoutes } from "../routes/BaseRoutes";
import CommunityRoutes from "../routes/CommunityRoutes";
import { DashboardRoutes } from "../routes/DashboardRoutes";
import GameRoutes from "../routes/GameRoutes";
import JobRoutes from "../routes/JobRoutes";
import { LandingRoutes } from "../routes/LandingRoutes";
import { ParentRoutes } from "../routes/ParentRoutes";
import { PartnersRoutes } from "../routes/PartnersRoutes";
import PaymentRoutes from "../routes/PaymentRoutes";
import ProfileRoutes from "../routes/ProfileRoutes";
import { SchoolRoutes } from "../routes/SchoolRoutes";
import BusinessRoutes from "../routes/sms/BusinessRoutes";
import StaffRoutes from "../routes/StaffRoutes";
import StudentClassroomRoutes from "../routes/StudentClassroomRoutes";
import StudentRoutes from "../routes/StudentRoutes";
import TeacherJobRoutes from "../routes/TeacherJobRoutes";
import TeacherRoutes from "../routes/TeacherRoutes";
import AppProviders from "../routes/wrappers/AppProviders";
import SchoolRouteWrapper from "../routes/wrappers/SchoolRouteWrapper";
import { GET } from "../utils/request";
import "./index.css";

function App() {
  const { user } = useUserContext();
  const [showModal, setShowModal] = useState(false);
  const { installApp, canInstall, isIOS } = usePWAInstall();

  useEffect(() => {
    if (canInstall) {
      const timer = setTimeout(() => setShowModal(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [canInstall]);

  const handleInstall = async () => {
    await installApp();
    setShowModal(false);
  };

  useEffect(() => {
    // function to fetch csrf
    if (!user) return;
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
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC SCHOOL WEBSITES ================= */}
        {LandingRoutes}
        <Route element={<SchoolRouteWrapper />}>{SchoolRoutes}</Route>

        {/* ================= PLATFORM APP ================= */}
        {AuthRoutes}
        <Route element={<AppProviders />}>
          <Route element={<MainLayoutWrapper />}>{CommunityRoutes}</Route>
          <Route element={<Authenticator />}>
            <Route element={<MainLayoutWrapper />}>
              {StaffRoutes}
              {AIRoutes}
              {PaymentRoutes}
              {AccountRoutes}
              {BusinessRoutes}
              {StudentClassroomRoutes}
              {AdminJobRoutes}
              {JobRoutes}
              {PartnersRoutes}
              {TeacherJobRoutes}
              {DashboardRoutes}
              {ProfileRoutes}
              {GameRoutes}
              {BaseRoutes}
              {StudentRoutes}
              {TeacherRoutes}
              {ParentRoutes}
              <Route path="comingsoon" element={<ComingSoon />} />
            </Route>
            <Route element={<GeneralLayout />}>
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="chooseplan" element={<ChoosePlan />} />
              <Route path="welcome" element={<OnboardNextStep />} />
            </Route>
          </Route>
        </Route>

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <ConfirmDialog />
      <ToastContainer />
      <Toaster position="top-center" />
      <ModalDialog />
      <CustomSnackBar />
      <PageLoader />
      <InstallModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onInstall={handleInstall}
        isIOS={isIOS}
      />
    </BrowserRouter>
  );
}

export default App;
