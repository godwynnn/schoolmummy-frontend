import { Route } from "react-router-dom";
import SchoolDetail from "../pages/school/SchoolDetail";
import SchoolStudentList from "../pages/school/SchoolStudentList";
import SchoolsList from "../pages/parents/SchoolsList";
// import Authenticator from "../layouts/Authenticator";
// import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import RequestSchoolChildAccess from "../pages/school/RequestSchoolChildAccess";

export const SchoolRoutes = (
  <>
  {/* <Route path="" element={<Authenticator element={<MainLayoutWrapper />} />}> */}
      <Route path="s">
        <Route path=":sid" >
          <Route index element={<SchoolDetail />} />
          {/* <Route path="students" element={<SchoolStudentList />} /> */}


        </Route>
        <Route path="student/parent/access" element={<RequestSchoolChildAccess />} />
      </Route>
  {/* </Route> */}

    <Route path="schools">
      <Route index element={<SchoolsList />} />
      {/* <Route path="school/:sid" element={<SchoolDetail />} /> */}
    </Route>
  </>
);
