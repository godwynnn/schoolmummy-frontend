import { Route } from "react-router-dom";
import AccountLayoutWrapper from "../layouts/AccountLayoutWrapper";
import Authenticator from "../layouts/Authenticator";
import Billing from "../pages/account/billing/Billing";
import Upgrade from "../pages/account/billing/Upgrade";
import Profile from "../pages/account/profile/Profile";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";

const AccountRoutes = (
  <Route
    path="/account"
    element={<Authenticator element={<AccountLayoutWrapper />} />}
  >
    <Route path="upgrade" element={<Upgrade />} />
    <Route path="choose-plan" element={<Upgrade />} />
    <Route path="profile" element={<Profile />} />
    <Route path="billing" element={<Billing />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default AccountRoutes;
