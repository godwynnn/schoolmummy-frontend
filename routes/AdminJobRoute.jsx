import { Route } from "react-router-dom";
import AdminJobLayoutWrapper from "../layouts/AdminJobLayoutWrapper";
import PageNotFound from "../pages/PageNotFound";

const AdminJobRoutes = (
  <Route path="/job/admin" element={<AdminJobLayoutWrapper />}>
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default AdminJobRoutes;
