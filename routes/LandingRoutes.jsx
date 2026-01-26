import { Route } from "react-router-dom";
import Home from "../pages/landing/Home";
import Landing from "../pages/landing/Landing";

export const LandingRoutes = (
  <Route path="/">
    <Route index element={<Home />} />
    <Route path="about" element={<Landing />} />
  </Route>
);
