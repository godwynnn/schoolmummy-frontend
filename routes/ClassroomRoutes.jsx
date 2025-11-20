// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import PageNotFound from "../pages/PageNotFound";

const ClassroomRoutes = (
  <>
      <Route path="business"    element={<Authenticator element={<MainLayoutWrapper />} />}>
     
      </Route>
      <Route path="*" element={<PageNotFound />} />

  </>
);

export default ClassroomRoutes;
