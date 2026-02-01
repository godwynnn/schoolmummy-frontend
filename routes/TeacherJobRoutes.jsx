import { Route } from "react-router-dom";
import TeacherJobLayoutWrapper from "../layouts/TeacherJobLayoutWrapper";
import PageNotFound from "../pages/PageNotFound";
// import Job from "../pages/teacher/Job";

const TeacherJobRoutes = (
  <Route path="/job/teacher" element={<TeacherJobLayoutWrapper />}>
    {/* <Route index element={<Job />} /> */}
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default TeacherJobRoutes;
