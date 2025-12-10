// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import MarkAttendance from "../pages/attendance/MarkAttendance";
import Dashboard from "../pages/dashboard/Dashboard";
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
                <Route path="attendance" element={<MarkAttendance />} />

      <Route path="dashboard" element={<Dashboard />} />
      <Route path="feedback" element={<FeedbackForm />} />
      <Route path="for-you" element={<ForYou />} />
    </Route>
  </>
);

