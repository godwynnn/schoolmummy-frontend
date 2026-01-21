// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import MarkAttendance from "../pages/attendance/MarkAttendance";
import FeedbackForm from "../pages/FeedbackForm";
import PartnerMain from "../pages/partners/PartnerMain";

export const PartnersRoutes = (
  <>
    <Route path="/" element={<Authenticator element={<MainLayoutWrapper />} />}>
      {/* Teacher/Admin dashboard routes */}
      <Route path="partner">
        <Route index element={<PartnerMain />} />
        <Route path="referrals" element={<MarkAttendance />} />
        <Route path="feedback" element={<FeedbackForm />} />
      </Route>
    </Route>
  </>
);
