import { Route } from "react-router-dom";
import SchoolDetail from "../pages/school/SchoolDetail";
import SchoolStudentList from "../pages/school/SchoolStudentList";
// import Authenticator from "../layouts/Authenticator";
// import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import RequestSchoolChildAccess from "../pages/school/RequestSchoolChildAccess";

export const SchoolRoutes = (
  // <Route path="" element={<Authenticator element={<MainLayoutWrapper />} />}>
    <Route path="s">
      <Route path=":sid" >
        <Route index element={<SchoolDetail />} />
        {/* <Route path="students" element={<SchoolStudentList />} /> */}
        <Route path="student/parent/access" element={<RequestSchoolChildAccess />} />

      </Route>
    </Route>
  // </Route>
);
