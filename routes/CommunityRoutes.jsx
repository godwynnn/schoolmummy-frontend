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
import Community from "../pages/community/Community";
import CommunityLayoutWrapper from "../layouts/CommunityLayoutWrapper";
import Status from "../pages/community/Status";

const CommunityRoutes = (
  <Route path="/community" element={<CommunityLayoutWrapper />}>
    <Route index element={<Authenticator element={<Community />} />} />
    <Route path=":username/status/:id" element={<Status />} />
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

export default CommunityRoutes;
