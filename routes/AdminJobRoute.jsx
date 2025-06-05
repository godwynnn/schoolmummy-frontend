import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import Job from "../pages/admin/Job";
import AdminJobLayoutWrapper from "../layouts/AdminJobLayoutWrapper";
import CreateJob from "../pages/job/CreateJob";
import JobDetails from "../pages/job/JobDetails";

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