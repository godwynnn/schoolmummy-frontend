import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import SplashScreen from "../pages/SplashScreen";
import PaymentLayout from "../layouts/PaymentLayout";
import MakePayment from "../pages/payment/MakePayment";
import PageNotFound from "../pages/PageNotFound";

const PaymentRoutes = (
  <Route
    path="/pay"
    element={
      <SplashScreen Element={<Authenticator Element={<PaymentLayout />} />} />
    }
  >
    <Route path="make-payment/:id" element={<MakePayment />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default PaymentRoutes;
