import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import EditProfessionalProfile from "../pages/account/profile/EditProfessionalProfile";
import EditProfile from "../pages/account/profile/EditProfile";
import MyProfessionalProfile from "../pages/account/profile/MyProfessionalProfile";
import ProfessionalProfile from "../pages/account/profile/ProfessionalProfile";
import Profile from "../pages/account/profile/Profile";
import UploadProfilePicture from "../pages/account/profile/UploadProfilePicture";
import ChangeEmail from "../pages/account/security/ChangeEmail";
import ChangePassword from "../pages/account/security/ChangePassword";
import ProfileConfirmCode from "../pages/account/security/ProfileConfirmCode";
import ProfileSetNewEmail from "../pages/account/security/ProfileSetNewEmail";
import ProfileSetNewPassword from "../pages/account/security/ProfileSetNewPassword";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";

const ProfileRoutes = (
  <Route path="/" element={<Authenticator />}>
    {/* <Route path="welcome" element={<OnboardNextStep />} /> */}

    <Route path="/" element={<MainLayoutWrapper />}>
      <Route path="p/:username" element={<ProfessionalProfile />} />
      <Route path="/profile">
        <Route index element={<Profile />} />
        <Route path="edit" element={<EditProfile />} />
        <Route path="professional" element={<MyProfessionalProfile />} />
        <Route path="professional/edit" element={<EditProfessionalProfile />} />
        <Route path="password/change" element={<ChangePassword />} />
        <Route path="upload-avatar" element={<UploadProfilePicture />} />
        <Route path="email/change" element={<ChangeEmail />} />
        <Route path="confirm-code" element={<ProfileConfirmCode />} />
        <Route path="password/set" element={<ProfileSetNewPassword />} />
        <Route path="email/set" element={<ProfileSetNewEmail />} />
        <Route path="comingsoon" element={<ComingSoon />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Route>
  </Route>
);

export default ProfileRoutes;
