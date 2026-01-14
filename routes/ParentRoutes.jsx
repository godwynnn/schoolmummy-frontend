import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import ParentDashboard from '../pages/parents/ParentDashboard'
import ChildrenList from "../pages/parents/ChildrenList";
import ChildProfile from "../pages/parents/ChildProfile";

export const ParentRoutes = (
  <Route path="parent" element={<Authenticator element={<MainLayoutWrapper  />} />}>
    <Route index element={<ParentDashboard />} />
    <Route path="children" element={<ChildrenList/>}/>
    <Route path="child/:cid" element={<ChildProfile/>}/>
    
  </Route>
);
