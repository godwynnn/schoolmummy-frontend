import "./App.css";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import StudentLayout from "../layouts/StudentLayout";
import AuthLayout from "../layouts/AuthLayout";
import { useLoadingContext } from "../contexts/LoadingContext";
import Result from "../pages/students/Results";
import ResultTemplate from "../components/student/ResultTemplate";
import ComingSoon from "../pages/ComingSoon";
import Admission from "../pages/students/Admission";
import Apply from "../pages/students/Apply";
import EditProfile from "../pages/profile/EditProfile";
import SplashScreen from "../pages/SplashScreen";
import Onboarding from "../layouts/Onboarding";
import Spinner from "../components/Spinner";
import ChooseProfile from "../pages/auth/ChooseProfile";
import { ToastContainer } from "react-toastify";
import { Dashboard as StudentDashboard } from "../pages/students/Dashboard";
import SelectSchool from "../pages/students/SelectSchool";
import PaymentLayout from "../layouts/PaymentLayout";
import MakePayment from "../pages/payment/MakePayment";
import Authenticator from "../layouts/Authenticator";
import ProfileLayout from "../layouts/ProfileLayout";
import ChangePassword from "../pages/profile/ChangePassword";
import ProfileConfirmCode from "../pages/profile/ProfileConfirmCode";
import ProfileSetNewPassword from "../pages/profile/ProfileSetNewPassword";
import ProfileSetNewEmail from "../pages/profile/ProfileSetNewEmail";
import ChangeEmail from "../pages/profile/ChangeEmail";
import StudentProfile from "../pages/students/StudentProfile";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerifyEmail from "../pages/auth/VerifyEmail";
import SetNewPassword from "../pages/auth/SetNewPassword";
import ConfirmCode from "../pages/auth/ConfirmCode";
import PageNotFound from "../pages/PageNotFound";
import AdminRoutes from "../routes/AdminRoutes";
import ConfirmDialog from "../components/ConfirmDialog";
import TeacherRoutes from "../routes/TeacherRoutes";
import ModalDialog from "../components/ModalDialog";

function App() {
  const { isLoading, setIsLoading } = useLoadingContext();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Onboarding />}>
          <Route index element={<SplashScreen />} />
        </Route>
        <Route
          path="/student"
          element={<Authenticator Element={<StudentLayout />} />}
        >
          <Route path="result" element={<Result />} />
          <Route index element={<StudentDashboard />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="result/view" element={<ResultTemplate />} />
          <Route path="admission" element={<Admission />} />
          <Route path="apply/:id" element={<Apply />} />
          <Route path="select-school" element={<SelectSchool />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="comingsoon" element={<ComingSoon />} />
        </Route>
        {AdminRoutes}
        {TeacherRoutes}
        <Route path="/profile" element={<ProfileLayout />}>
          {/* <Route index element={<Profile />} /> */}
          <Route path="edit" element={<EditProfile />} />
          <Route path="password/change" element={<ChangePassword />} />
          <Route path="email/change" element={<ChangeEmail />} />
          <Route path="confirm-code" element={<ProfileConfirmCode />} />
          <Route path="password/set" element={<ProfileSetNewPassword />} />
          <Route path="email/set" element={<ProfileSetNewEmail />} />
        </Route>
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="confirm-code" element={<ConfirmCode />} />
          <Route path="verify-email" element={<VerifyEmail />} />
          <Route path="profile/edit" element={<EditProfile />} />
          <Route path="set-new-password" element={<SetNewPassword />} />
          <Route path="choose-profile" element={<ChooseProfile />} />
        </Route>
        <Route
          path="/pay"
          element={<Authenticator Element={<PaymentLayout />} />}
        >
          <Route path="make-payment/:id" element={<MakePayment />} />
        </Route>
        <Route path="*" element={<PageNotFound />}>
          {/* <Route path="make-payment/:id" element={<MakePayment />} /> */}
        </Route>
      </Routes>
      <Spinner loading={isLoading} />
      <ConfirmDialog />
      <ToastContainer />

      <ModalDialog />
    </BrowserRouter>
  );
}

export default App;
