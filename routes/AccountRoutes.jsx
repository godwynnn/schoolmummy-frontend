import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import GeneralLayout from "../layouts/GeneralLayout";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import AccountMain from "../pages/account/AccountMain";
import Billing from "../pages/account/billing/Billing";
import Upgrade from "../pages/account/billing/Upgrade";
import EditProfile from "../pages/account/profile/EditProfile";
import UploadProfilePicture from "../pages/account/profile/UploadProfilePicture";
import ChangeEmail from "../pages/account/security/ChangeEmail";
import ChangePassword from "../pages/account/security/ChangePassword";
import ProfileConfirmCode from "../pages/account/security/ProfileConfirmCode";
import ProfileSetNewEmail from "../pages/account/security/ProfileSetNewEmail";
import ProfileSetNewPassword from "../pages/account/security/ProfileSetNewPassword";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";

const AccountRoutes = (
  <Route path="/account">
    <Route
     
      element={<Authenticator element={<GeneralLayout />} />}
    >
      <Route path="choose-plan" element={<Upgrade />} />
    </Route>
    <Route element={<Authenticator element={<MainLayoutWrapper />} />}>
      <Route index element={<AccountMain />} />
      <Route path="upgrade" element={<Upgrade />} />
      <Route path="billing" element={<Billing />} />
      <Route path="profile">
        <Route path="comingsoon" element={<ComingSoon />} />
        <Route path="edit" element={<EditProfile />} />
        <Route path="password/change" element={<ChangePassword />} />
        <Route path="upload-avatar" element={<UploadProfilePicture />} />
        <Route path="email/change" element={<ChangeEmail />} />
        <Route path="confirm-code" element={<ProfileConfirmCode />} />
        <Route path="password/set" element={<ProfileSetNewPassword />} />
        <Route path="email/set" element={<ProfileSetNewEmail />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Route>
  </Route>
);

export default AccountRoutes;
