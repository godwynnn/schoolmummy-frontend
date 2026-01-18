import { Route } from "react-router-dom";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import SchoolDetail from "../pages/school/SchoolDetail";

export const SchoolRoutes = (
  <Route path="s" element={<MainLayoutWrapper />}>
    <Route path=":sid" element={<SchoolDetail />} />
  </Route>
);
