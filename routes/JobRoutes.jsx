import { Route } from "react-router-dom";
import Authenticator from "../HOCS/Authenticator";
import PageNotFound from "../pages/PageNotFound";
import Apply from "../pages/job/Apply";
import CreateJob from "../pages/job/CreateJob";
import ParentCreateJob from "../pages/job/ParentCreateJob";
import HireTeachers from "../pages/job/HireTeachers";
import JobApplicationDetails from "../pages/job/JobApplicationDetails";
import JobApplicationView from "../pages/job/JobApplicationView";
import JobDetails from "../pages/job/JobDetails";
import JobMain from "../pages/job/JobMain";
import List from "../pages/job/List";
import My from "../pages/job/My";
import Me from "../pages/job/me";

const JobRoutes = (
  <Route path="/job">
    <Route index element={<JobMain />} />
    <Route path="parent/create" element={<ParentCreateJob />} />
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
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default JobRoutes;
