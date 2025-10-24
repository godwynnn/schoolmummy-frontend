import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import TeacherJobLayoutWrapper from "../layouts/TeacherJobLayoutWrapper";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
// import Job from "../pages/teacher/Job";

const TeacherJobRoutes = (
  <Route
    path="/job/teacher"
    element={<Authenticator element={<TeacherJobLayoutWrapper />} />}
  >
    {/* <Route index element={<Job />} /> */}
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default TeacherJobRoutes;