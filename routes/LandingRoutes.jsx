import { Route } from "react-router-dom";
import About from "../pages/landing/About";
import Home from "../pages/landing/Home";

export const LandingRoutes = (
  <Route path="/">
    <Route index element={<Home />} />
    <Route path="about" element={<About />} />
  </Route>
);
