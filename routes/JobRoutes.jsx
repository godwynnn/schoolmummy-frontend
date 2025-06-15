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
import JobApplicationDetails from "../pages/job/JobApplicationDetails";
import Me from "../pages/job/me";
import JobApplicationView from "../pages/job/JobApplicationView";

const JobRoutes = (
  <Route path="/job" element={<JobLayoutWrapper />}>
    <Route index element={<Job />} />
    <Route path="detail/:id" element={<JobDetails />} />
    <Route
      path="application/:jid/:aid"
      element={<Authenticator element={<JobApplicationDetails />} />}
    />
    <Route
      path="application/view/:jid/:aid"
      element={<Authenticator element={<JobApplicationView />} />}
    />
    <Route path="apply/:id" element={<Authenticator element={<Apply />} />} />
    <Route path="list" element={<List />} />
    <Route path="hire" element={<HireTeachers />} />
    <Route path="my" element={<Authenticator element={<My />} />} />
    <Route path="me" element={<Authenticator element={<Me />} />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default JobRoutes;
