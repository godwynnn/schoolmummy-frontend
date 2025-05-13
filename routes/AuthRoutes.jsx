import React from "react";
import { Route } from "react-router-dom";
import EditProfile from "../pages/profile/EditProfile";

import AuthLayout from "../layouts/AuthLayout";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Signup from "../pages/auth/Signup";
import ConfirmCode from "../pages/auth/ConfirmCode";
import VerifyEmail from "../pages/auth/VerifyEmail";
import SetNewPassword from "../pages/auth/SetNewPassword";
import ChooseProfile from "../pages/auth/ChooseProfile";
import Login from "../pages/auth/Login";

const AuthRoutes = (
  <Route path="/auth" element={<AuthLayout />}>
    <Route path="login" element={<Login />} />
    <Route path="signup" element={<Signup />} />
    <Route path="forgot-password" element={<ForgotPassword />} />
    <Route path="confirm-code" element={<ConfirmCode />} />
    <Route path="verify-email" element={<VerifyEmail />} />
    <Route path="profile/edit" element={<EditProfile />} />
    <Route path="set-new-password" element={<SetNewPassword />} />
    <Route path="choose-profile" element={<ChooseProfile />} />
  </Route>
);

export default AuthRoutes;
