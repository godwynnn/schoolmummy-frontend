import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { PaymentLayoutWrapper } from "../layouts/PaymentLayoutWrapper";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import MakePayment from "../pages/pay/MakePayment";

const PaymentRoutes = (
  <Route
    path="/pay"

    element={<Authenticator element={<PaymentLayoutWrapper />} />
    }
  >
    <Route path="make-payment/:iid" element={<MakePayment />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default PaymentRoutes;
