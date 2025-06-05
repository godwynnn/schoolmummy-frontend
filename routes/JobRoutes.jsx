import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import Job from "../pages/admin/Job";
import JobDetails from "../pages/job/JobDetails";
import JobLayoutWrapper from "../layouts/JobLayoutWrapper";

const JobRoutes = (
  <Route
    path="/job"
    element={<JobLayoutWrapper />}
  >
    <Route index element={<Job />} />
    <Route path="detail/:id" element={<JobDetails />} />
    
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default JobRoutes;