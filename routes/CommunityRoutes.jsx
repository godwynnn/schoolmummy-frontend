import { Route } from "react-router-dom";
import Authenticator from "../HOCS/Authenticator";
import Community from "../pages/community/Community";
import Status from "../pages/community/Status";

const CommunityRoutes = (
  <Route path="/community" element={<Authenticator />}>
    <Route index element={<Community />} />
    <Route path=":username/status/:id" element={<Status />} />
  </Route>
);

export default CommunityRoutes;
