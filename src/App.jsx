import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import ConfirmDialog from "../components/ConfirmDialog";
import CustomSnackBar from "../components/CustomSnackBar";
import ModalDialog from "../components/ModalDialog";
import { useUserContext } from "../contexts/UserContext";
import AllUserLayout from "../layouts/AllUserLayout";
import GeneralLayout from "../layouts/GeneralLayout";
import Onboarding from "../layouts/Onboarding";
import { SchoolWrapper } from "../layouts/SchoolWrapper";
import StudentLayout from "../layouts/StudentLayout";
import MyProfessionalProfile from "../pages/account/profile/MyProfessionalProfile";
import ProfessionalProfile from "../pages/account/profile/ProfessionalProfile";
import ComingSoon from "../pages/ComingSoon";
import OnBoard from "../pages/onBoard";
import PageNotFound from "../pages/PageNotFound";
import Privacy from "../pages/Privacy";
import EditProfessionalProfile from "../pages/school/EditProfessionalProfile";
import Terms from "../pages/Terms";
import AccountRoutes from "../routes/AccountRoutes";
import AdminJobRoutes from "../routes/AdminJobRoute";
import { AIRoutes } from "../routes/AIRoutes";
import AuthRoutes from "../routes/AuthRoutes";
import CBTRoutes from "../routes/CBTRoutes";
import ClassroomRoutes from "../routes/ClassroomRoutes";
import CommunityRoutes from "../routes/CommunityRoutes";
import { DashboardRoutes } from "../routes/DashboardRoutes";
import GameRoutes from "../routes/GameRoutes";
import JobRoutes from "../routes/JobRoutes";
import PaymentRoutes from "../routes/PaymentRoutes";
import SchoolRoutes from "../routes/SchoolRoutes";
import StudentRoutes from "../routes/StudentRoutes";
import TeacherJobRoutes from "../routes/TeacherJobRoutes";
import { GET } from "../utils/request";
import "./index.css";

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
                    <SchoolWrapper />
                  ) : (
                    <StudentLayout />
                  )
                ) : (
                  <AllUserLayout />
                )
              }
            >
              <Route path="p/:username" element={<ProfessionalProfile />} />
              <Route path="my/profile" element={<MyProfessionalProfile />} />
              <Route
                path="profile/edit"
                element={<EditProfessionalProfile />}
              />
            </Route>

            <Route path="/" element={<GeneralLayout />}>
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
            </Route>

            {AccountRoutes}
            {SchoolRoutes}
            {ClassroomRoutes}
            {AdminJobRoutes}
            {JobRoutes}
            {CommunityRoutes}
            {TeacherJobRoutes}
            {DashboardRoutes}
            {GameRoutes}
            {AuthRoutes}
            {CBTRoutes}
            {AIRoutes}
            {PaymentRoutes}
            {StudentRoutes}
          </Routes>

          <ConfirmDialog />
          <ToastContainer />
          <Toaster position="top-center" />
          <ModalDialog />
          <CustomSnackBar />
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
