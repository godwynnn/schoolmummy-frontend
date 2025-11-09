import { Route } from "react-router-dom";
import AdminJobLayoutWrapper from "../layouts/AdminJobLayoutWrapper";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";

const AdminJobRoutes = (
  <Route
    path="/job/admin"
    element={<Authenticator element={<AdminJobLayoutWrapper />} />}
  >

    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default AdminJobRoutes;