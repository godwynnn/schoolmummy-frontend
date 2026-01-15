import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import ParentDashboard from '../pages/parents/ParentDashboard'
import ChildrenList from "../pages/parents/ChildrenList";
import ChildProfile from "../pages/parents/ChildProfile";
import SchoolsList from "../pages/parents/SchoolsList";
import SchoolDetail from "../pages/parents/SchoolDetail";


export const ParentRoutes = (
  <Route path="parent" element={<Authenticator element={<MainLayoutWrapper  />} />}>
    <Route index element={<ParentDashboard />} />
    <Route path="children" element={<ChildrenList/>}/>
    <Route path="pc/:pcid" element={<ChildProfile/>}/>

    <Route path="schools">
      <Route path="find" element={<SchoolsList />} />
      <Route path="school/:sid" element={<SchoolDetail />} />

    </Route>
    
  </Route>
);
