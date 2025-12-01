// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import Dashboard from "../pages/dashboard/BusinessDashboard";
import FeedbackForm from "../pages/FeedbackForm";
import ForYou from "../pages/school/ForYou";

export const DashboardRoutes = (
  <>
    <Route
      path="/"
      element={<Authenticator element={<MainLayoutWrapper />} />}
    >
      {/* Teacher/Admin dashboard routes */}
      <Route index element={<Dashboard />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="feedback" element={<FeedbackForm />} />
      <Route path="for-you" element={<ForYou />} />
    </Route>
  </>
);

