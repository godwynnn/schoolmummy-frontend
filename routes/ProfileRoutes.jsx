import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
// import ComingSoon from "../pages/ComingSoon";
// import EditProfile from "../pages/profile/EditProfile";
import SplashScreen from "../pages/SplashScreen";
import ProfileLayout from "../layouts/ProfileLayout";

const ProfileRoutes = (
  <Route
    path="/profile"
    element={
      <SplashScreen element={<Authenticator element={<ProfileLayout />} />} />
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
