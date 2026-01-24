import { Route } from "react-router-dom";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import Home from "../pages/landing/Home";

export const LandingRoutes = (
  <Route path="/" element={<MainLayoutWrapper />}>
    <Route index element={<Home />} />
  </Route>
);
