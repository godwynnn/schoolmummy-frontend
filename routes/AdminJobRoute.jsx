import { Route } from "react-router-dom";
import AdminJobLayoutWrapper from "../layouts/AdminJobLayoutWrapper";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import CreateJob from "../pages/job/CreateJob";
import JobDetails from "../pages/job/JobDetails";
import PageNotFound from "../pages/PageNotFound";
import Job from "../pages/school/Job";

const AdminJobRoutes = (
  <Route
    path="/job/admin"
    element={<Authenticator element={<AdminJobLayoutWrapper />} />}
  >
    <Route index element={<Job />} />
    <Route path="detail/:id" element={<JobDetails />} />
    <Route path="create" element={<CreateJob />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default AdminJobRoutes;