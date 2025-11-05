import { Route } from "react-router-dom";
import AccountLayoutWrapper from "../layouts/AccountLayoutWrapper";
import Authenticator from "../layouts/Authenticator";
import Billing from "../pages/account/billing/Billing";
import Upgrade from "../pages/account/billing/Upgrade";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";

const AccountRoutes = (
  <Route
    path="/account"
    element={<Authenticator element={<AccountLayoutWrapper />} />}
  >
    {/* <Route path="profile">
      <Route index element={<Profile />} />
      <Route path="professional" element={<MyProfessionalProfile />} />

      <Route path="edit" element={<EditProfile />} />
      <Route path="password/change" element={<ChangePassword />} />
      <Route path="upload-avatar" element={<UploadProfilePicture />} />
      <Route path="email/change" element={<ChangeEmail />} />
      <Route path="confirm-code" element={<ProfileConfirmCode />} />
      <Route path="password/set" element={<ProfileSetNewPassword />} />
      <Route path="email/set" element={<ProfileSetNewEmail />} />
    </Route> */}
    <Route path="choose-plan" element={<Upgrade />} />
    <Route path="billing" element={<Billing />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default AccountRoutes;
