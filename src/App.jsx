import "./App.css";
import { Route, Routes, BrowserRouter, useNavigate } from "react-router-dom";
import StudentLayout from "../layouts/StudentLayout";
import AuthLayout from "../layouts/AuthLayout";
import { ProductsContextProvider } from "../contexts/ProductsContext";
import LoadingContextProvider, {
  UseLoadingContext,
} from "../contexts/LoadingContext";
import { UserContextProvider, UseUserContext } from "../contexts/UserContext";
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
import { Dashboard as AdminDashboard } from "../pages/admin/Dashboard";
import { Dashboard as TeacherDashboard } from "../pages/teacher/Dashboard";
import Schools from "../pages/admin/Schools";
import AddSchool from "../pages/admin/AddSchool";
import SelectSchool from "../pages/students/SelectSchool";
import School from "../pages/admin/School";
import AddCampus from "../pages/admin/AddCampus";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { UseModalContext } from "../contexts/ModalContext";
import { XMarkIcon } from "@heroicons/react/24/outline";
import Campus from "../pages/admin/campus";
import EditCampus from "../pages/admin/EditCampus";
import EditSchool from "../pages/admin/EditSchool";
import ChoosePlan from "../pages/admin/ChoosePlan";
import PaymentLayout from "../layouts/PaymentLayout";
import MakePayment from "../pages/payment/MakePayment";
import Authenticator from "../layouts/Authenticator";
import AdminLayoutWrapper from "../layouts/AdminLayoutWrapper";
import Billing from "../pages/Billing";
import ProfileLayout from "../layouts/ProfileLayout";
import ChangePassword from "../pages/profile/ChangePassword";
import ProfileConfirmCode from "../pages/profile/ProfileConfirmCode";
import ProfileSetNewPassword from "../pages/profile/ProfileSetNewPassword";
import AdminProfile from "../pages/admin/AdminProfile";
import ProfileSetNewEmail from "../pages/profile/ProfileSetNewEmail";
import ChangeEmail from "../pages/profile/ChangeEmail";
import AddStudent from "../pages/admin/AddStudent";
import Student from "../pages/admin/Student";
import StudentProfile from "../pages/students/StudentProfile";
import EditStudent from "../pages/admin/EditStudent";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerifyEmail from "../pages/auth/VerifyEmail";
import SetNewPassword from "../pages/auth/SetNewPassword";
import ConfirmCode from "../pages/auth/ConfirmCode";
import PageNotFound from "../pages/PageNotFound";
import TeacherLayoutWrapper from "../layouts/TeacherLayoutWrapper";
import TeacherProfile from "../pages/teacher/TeacherProfile";
import JoinSchool from "../pages/teacher/JoinSchool";
import JoinRequest from "../pages/admin/JoinRequest";
import Teacher from "../pages/admin/Teacher";
import AdminRoutes from "../routes/AdminRoutes";
import ConfirmDialog from "../components/ConfirmDialog";
import { UseConfirmContext } from "../contexts/ConfirmDialogContext";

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
          <Route
            path="/teacher"
            element={<Authenticator Element={<TeacherLayoutWrapper />} />}
          >
            <Route index element={<TeacherDashboard />} />
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="schools" element={<Schools />} />
            <Route path="profile/billing" element={<Billing />} />
            <Route path="choose-plan" element={<ChoosePlan />} />
            {/* <Route path="set-plan/:name" element={<School />} /> */}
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
          </Route>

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
