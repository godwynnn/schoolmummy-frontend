// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import VerifyReport from "../pages/students/VerifyReport";

export const BaseRoutes = (
  <>
    <Route path="/">
      <Route path="verify-report/:rid" element={<VerifyReport />} />
    </Route>
  </>
);
