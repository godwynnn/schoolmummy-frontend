import "./App.css";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import StudentLayout from "../layouts/StudentLayout";
import AuthLayout from "../layouts/AuthLayout";
import { ProductsContextProvider } from "../contexts/ProductsContext";
import LoadingContextProvider, {
  UseLoadingContext,
} from "../contexts/LoadingContext";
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
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { UseModalContext } from "../contexts/ModalContext";
import { XMarkIcon } from "@heroicons/react/24/outline";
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

function App() {
  const { isLoading, setIsLoading } = UseLoadingContext();
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = UseModalContext();
  return (
    <ProductsContextProvider>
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
          {/* <Route
            path="/teacher"
            element={<Authenticator Element={<TeacherLayoutWrapper />} />}
          >
            <Route index element={<TeacherDashboard />} />
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="schools" element={<Schools />} />
            <Route path="profile/billing" element={<Billing />} />
            <Route path="choose-plan" element={<ChoosePlan />} />
            <Route path="school/:id" element={<School />} />
            <Route path="school/edit/:id" element={<EditSchool />} />
            <Route path="student/profile/:id" element={<Student />} />
            <Route path="campus/:sid/:cid" element={<Campus />} />
            <Route path="campus/edit/:sid/:cid" element={<EditCampus />} />
            <Route path="school/add-campus/:id" element={<AddCampus />} />
            <Route path="join-school/" element={<JoinSchool />} />
            <Route path="add-student/:sid/:cid" element={<AddStudent />} />
            <Route path="student/profile/edit/:id" element={<EditStudent />} />
            <Route path="profile" element={<TeacherProfile />} />
            <Route path="edit-profile" element={<EditProfile />} />
            <Route path="comingsoon" element={<ComingSoon />} />
          </Route> */}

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
        <ConfirmDialog/>
        <ToastContainer />

        {/* <Button onClick={handleOpen}>Open modal</Button> */}
        <Modal
          className="flex flex-wrap items-center justify-center border-0"
          onClick={() =>
            setModalStatus((current) => ({ ...current, isOpen: false }))
          }
          open={isOpen}
          onClose={onClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box
            className={
              "bg-white border-0 p-10 outline-0 relative rounded-2xl w-xs md:w-lg"
            }
          >
            <XMarkIcon
              className="cursor-pointer absolute right-5 top-5"
              width={25}
              onClick={() =>
                setModalStatus((current) => ({ ...current, isOpen: false }))
              }
            ></XMarkIcon>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              <p className="font-semibold">{title}</p>
            </Typography>
            <Typography id="modal-modal-description" sx={{ mt: 2 }}>
              {content}
            </Typography>
          </Box>
        </Modal>
      </BrowserRouter>
    </ProductsContextProvider>
  );
}

export default App;
