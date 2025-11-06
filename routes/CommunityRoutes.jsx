import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import Community from "../pages/community/Community";
import Status from "../pages/community/Status";
import Apply from "../pages/job/Apply";
import HireTeachers from "../pages/job/HireTeachers";
import JobApplicationDetails from "../pages/job/JobApplicationDetails";
import JobApplicationView from "../pages/job/JobApplicationView";
import List from "../pages/job/List";
import My from "../pages/job/My";
import Me from "../pages/job/me";

const CommunityRoutes = (
  <Route path="/community" element={<MainLayoutWrapper />}>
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
