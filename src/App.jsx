import "./App.css";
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

function App() {
  const { isLoading, setIsLoading } = useLoadingContext();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Onboarding />}>
          <Route index element={<OnBoard />} />
          <Route path="comingsoon" element={<ComingSoon />} />
          <Route
            path="*"
            element={
              <GeneralLayout>
                {" "}
                <PageNotFound />{" "}
              </GeneralLayout>
            }
          />
        </Route>
        <Route path="/" element={<GeneralLayout />}>
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
        </Route>

        {AdminRoutes}
        {AccountRoutes}
        {TeacherRoutes}
        {ProfileRoutes}
        {AuthRoutes}
        {PaymentRoutes}
        {StudentRoutes}
      </Routes>
      <Spinner loading={isLoading} />
      <ConfirmDialog />
      <ToastContainer />

      <ModalDialog />
    </BrowserRouter>
  );
}

export default App;
