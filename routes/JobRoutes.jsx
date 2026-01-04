import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import JobLayoutWrapper from "../layouts/JobLayoutWrapper";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import Apply from "../pages/job/Apply";
import CreateJob from "../pages/job/CreateJob";
import HireTeachers from "../pages/job/HireTeachers";
import Job from "../pages/job/Job";
import JobApplicationDetails from "../pages/job/JobApplicationDetails";
import JobApplicationView from "../pages/job/JobApplicationView";
import JobDetails from "../pages/job/JobDetails";
import List from "../pages/job/List";
import My from "../pages/job/My";
import Me from "../pages/job/me";

const JobRoutes = (
  <Route path="/job" element={<JobLayoutWrapper />}>
    <Route index element={<Job />} />
    <Route path="create" element={<CreateJob />} />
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
    <Route path="market" element={<List />} />
    <Route path="teachers" element={<HireTeachers />} />
    <Route path="my" element={<Authenticator element={<My />} />} />
    <Route path="me" element={<Authenticator element={<Me />} />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default JobRoutes;
