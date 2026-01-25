// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import FeedbackForm from "../pages/FeedbackForm";
import PartnerMain from "../pages/partners/PartnerMain";

export const PartnersRoutes = (
  <>
    <Route path="/">
      {/* Teacher/Admin dashboard routes */}
      <Route path="partner">
        <Route index element={<PartnerMain />} />
        <Route path="feedback" element={<FeedbackForm />} />
      </Route>
    </Route>
  </>
);
