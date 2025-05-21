import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
// import ComingSoon from "../pages/ComingSoon";
// import EditProfile from "../pages/profile/EditProfile";
import SplashScreen from "../pages/SplashScreen";
import ProfileLayout from "../layouts/ProfileLayout";
// import ChangePassword from "../pages/profile/ChangePassword";
// import ChangeEmail from "../pages/profile/ChangeEmail";
// import ProfileConfirmCode from "../pages/profile/ProfileConfirmCode";
// import ProfileSetNewPassword from "../pages/profile/ProfileSetNewPassword";
// import ProfileSetNewEmail from "../pages/profile/ProfileSetNewEmail";
// import PageNotFound from "../pages/PageNotFound";
// import UploadProfilePicture from "../pages/profile/UploadProfilePicture";
// import ChoosePlan from "../pages/account/ChoosePlan";

const ProfileRoutes = (
  <Route
    path="/profile"
    element={
      <SplashScreen Element={<Authenticator Element={<ProfileLayout />} />} />
    }
  >
    {/* <Route index element={<Profile />} />
    <Route path="edit" element={<EditProfile />} />
    <Route path="password/change" element={<ChangePassword />} />
    <Route path="upload-avatar" element={<UploadProfilePicture />} />
    <Route path="email/change" element={<ChangeEmail />} />
    <Route path="confirm-code" element={<ProfileConfirmCode />} />
    <Route path="password/set" element={<ProfileSetNewPassword />} />
    <Route path="email/set" element={<ProfileSetNewEmail />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} /> */}
  </Route>
);

export default ProfileRoutes;
