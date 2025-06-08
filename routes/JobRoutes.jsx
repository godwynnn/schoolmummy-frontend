import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import Job from "../pages/job/Job";
import JobDetails from "../pages/job/JobDetails";
import JobLayoutWrapper from "../layouts/JobLayoutWrapper";
import List from "../pages/job/List";
import HireTeachers from "../pages/job/HireTeachers";
import My from "../pages/job/My";
import Apply from "../pages/job/Apply";

const JobRoutes = (
  <Route
    path="/job"
    element={<JobLayoutWrapper />}
  >
    <Route index element={<Job />} />
    <Route path="detail/:id" element={<JobDetails />} />
    <Route path="apply/:id" element={<Authenticator element={<Apply />} />} />
    <Route path="list" element={<List />} />
    <Route path="hire" element={<HireTeachers />} />
    <Route path="my" element={<Authenticator element={<My />} />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default JobRoutes;