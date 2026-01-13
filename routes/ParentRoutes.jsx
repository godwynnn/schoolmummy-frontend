import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import ParentDashboard from '../pages/parents/ParentDashboard'

export const ParentRoutes = (
  <Route path="parent" element={<Authenticator element={<MainLayoutWrapper  />} />}>
    <Route index element={<ParentDashboard />} />
    
  </Route>
);
