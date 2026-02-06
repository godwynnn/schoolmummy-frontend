import { Route } from "react-router-dom";
import AllReports from "../pages/parents/AllReports";
import ChildProfile from "../pages/parents/ChildProfile";
import ChildrenList from "../pages/parents/ChildrenList";
import ParentMain from "../pages/parents/ParentMain";

export const ParentRoutes = (
  <>
    <Route path="parentconsole">
      <Route index element={<ParentMain />} />
      <Route path="children" element={<ChildrenList />} />
      <Route path="c/:pcid" element={<ChildProfile />} />
      <Route path="children/reports" element={<AllReports />} />
    </Route>

    {/* <Route path="schools">
      <Route index element={<SchoolsList />} />
      <Route path="school/:sid" element={<SchoolDetail />} />
    </Route> */}
  </>
);
