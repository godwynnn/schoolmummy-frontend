import { Route } from "react-router-dom";
import PageNotFound from "../pages/PageNotFound";
import MakePayment from "../pages/pay/MakePayment";

const PaymentRoutes = (
  <Route path="/pay">
    <Route path="make-payment/:iid" element={<MakePayment />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default PaymentRoutes;
