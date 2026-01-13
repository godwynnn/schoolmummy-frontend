import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import ParentDashboard from '../pages/parents/ParentDashboard'
import ChildrenList from "../pages/parents/ChildrenList";

export const ParentRoutes = (
  <Route path="parent" element={<Authenticator element={<MainLayoutWrapper  />} />}>
    <Route index element={<ParentDashboard />} />
    <Route path="children" element={<ChildrenList/>}/>
    
  </Route>
);
