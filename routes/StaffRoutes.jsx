import { Route } from "react-router-dom";
import SchoolInvitation from "../pages/teacher/school/schoolInvitation";
// import Job from "../pages/teacher/Job";

const StaffRoutes = (
  <Route path="/staff">
    <Route path="invite/:iid" element={<SchoolInvitation />} />
  </Route>
);

export default StaffRoutes;
