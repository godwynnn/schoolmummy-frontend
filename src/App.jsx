import "./App.css";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import StudentLayout from "../layouts/StudentLayout";
import Home from "../pages/Home";
import PageNotFound from "../pages/PageNotFound";
import Shop from "../pages/Shop";
import ProductDetails from "../pages/ProductDetails";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ForgotPassword from "../pages/ForgotPassword";
import VerifyEmail from "../pages/VerifyEmail";
import ConfirmCode from "../pages/ConfirmCode";
import SetNewPassword from "../pages/SetNewPassword";
import About from "../pages/About";
import SecondaryLayout from "../layouts/SecondaryLayout";
import { ProductsContextProvider } from "../contexts/ProductsContext";
import LoadingContextProvider, {
  UseLoadingContext,
} from "../contexts/LoadingContext";
import { UserContextProvider } from "../contexts/UserContext";
import Result from "../pages/students/Results";
import ResultTemplate from "../components/student/ResultTemplate";
import ComingSoon from "../pages/ComingSoon";
import Admission from "../pages/students/Admission";
import Apply from "../pages/students/Apply";
import Profile from "../pages/Profile";
import EditProfile from "../pages/EditProfile";
import SplashScreen from "../pages/SplashScreen";
import Onboarding from "../layouts/Onboarding";
import Spinner from "../components/Spinner";
import ChooseProfile from "../pages/auth/ChooseProfile";
import { ToastContainer } from "react-toastify";
import { Dashboard as StudentDashboard } from "../pages/students/Dashboard";
import { Dashboard as AdminDashboard } from "../pages/admin/Dashboard";
import AdminLayout from "../layouts/AdminLayout";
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
import { PlanContextProvider } from "../contexts/admin/PlanContext";
import PaymentLayout from "../layouts/PaymentLayout";
import MakePayment from "../pages/payment/MakePayment";

function App() {
  const { isLoading, setIsLoading } = UseLoadingContext();
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = UseModalContext();

  return (
    <UserContextProvider>
      <PlanContextProvider>
        <ProductsContextProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Onboarding />}>
                <Route index element={<SplashScreen />} />
              </Route>
              <Route path="/student" element={<StudentLayout />}>
                <Route path="result" element={<Result />} />
                <Route index element={<StudentDashboard />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="result/view" element={<ResultTemplate />} />
                <Route path="admission" element={<Admission />} />
                <Route path="apply/:id" element={<Apply />} />
                <Route path="select-school" element={<SelectSchool />} />
                <Route path="profile" element={<Profile />} />
                <Route path="edit-profile" element={<EditProfile />} />
                <Route path="comingsoon" element={<ComingSoon />} />
              </Route>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="schools" element={<Schools />} />
                <Route path="choose-plan" element={<ChoosePlan />} />
                {/* <Route path="set-plan/:name" element={<School />} /> */}
                <Route path="school/:id" element={<School />} />
                <Route path="school/edit/:id" element={<EditSchool />} />
                <Route path="campus/:sid/:cid" element={<Campus />} />
                <Route path="campus/edit/:sid/:cid" element={<EditCampus />} />
                <Route path="school/add-campus/:id" element={<AddCampus />} />
                <Route path="add-school" element={<AddSchool />} />
                <Route path="profile" element={<Profile />} />
                <Route path="edit-profile" element={<EditProfile />} />
                <Route path="comingsoon" element={<ComingSoon />} />
              </Route>

              <Route path="/auth" element={<AuthLayout />}>
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Signup />} />
                <Route path="forgot-password" element={<ForgotPassword />} />
                <Route path="confirm-code" element={<ConfirmCode />} />
                <Route path="verify-email" element={<VerifyEmail />} />
                <Route path="set-new-password" element={<SetNewPassword />} />
                <Route path="choose-profile" element={<ChooseProfile />} />
              </Route>
              <Route path="/pay" element={<PaymentLayout />}>
                <Route path="make-payment/:id" element={<MakePayment />} />
                
              </Route>
            </Routes>
            <Spinner loading={isLoading} />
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
      </PlanContextProvider>
    </UserContextProvider>
  );
}

export default App;
