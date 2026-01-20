import { Route } from "react-router-dom";
import SchoolDetail from "../pages/school/SchoolDetail";

export const SchoolRoutes = (
  <Route path="s">
    <Route path=":sid" element={<SchoolDetail />} />
  </Route>
);
