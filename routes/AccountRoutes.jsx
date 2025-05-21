import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import SplashScreen from "../pages/SplashScreen";
import PageNotFound from "../pages/PageNotFound";
import AccountLayoutWrapper from "../layouts/AccountLayoutWrapper";
import Billing from "../pages/account/billing/Billing";
import ChoosePlan from "../pages/account/profile/ChoosePlan";
import EditProfile from "../pages/account/profile/EditProfile";
import ChangePassword from "../pages/account/security/ChangePassword";
import UploadProfilePicture from "../pages/account/profile/UploadProfilePicture";
import ChangeEmail from "../pages/account/security/ChangeEmail";
import ProfileConfirmCode from "../pages/account/security/ProfileConfirmCode";
import ProfileSetNewPassword from "../pages/account/security/ProfileSetNewPassword";
import ProfileSetNewEmail from "../pages/account/security/ProfileSetNewEmail";
import Profile from "../pages/account/profile/Profile";

const AccountRoutes = (
  <Route
    path="/account"
    element={
      <SplashScreen
        Element={<Authenticator Element={<AccountLayoutWrapper />} />}
      />
    }
  >
    <Route
      path="profile"
    >
      <Route index element={<Profile />} />
      <Route path="choose-plan" element={<ChoosePlan />} />
      <Route path="edit" element={<EditProfile />} />
      <Route path="password/change" element={<ChangePassword />} />
      <Route path="upload-avatar" element={<UploadProfilePicture />} />
      <Route path="email/change" element={<ChangeEmail />} />
      <Route path="confirm-code" element={<ProfileConfirmCode />} />
      <Route path="password/set" element={<ProfileSetNewPassword />} />
      <Route path="email/set" element={<ProfileSetNewEmail />} />
    </Route>
      <Route path="billing" element={<Billing />} />
      <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default AccountRoutes;
