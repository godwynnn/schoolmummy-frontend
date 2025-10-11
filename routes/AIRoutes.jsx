import { Route } from "react-router-dom";
import AILayoutWrapper from "../layouts/AILayoutWrapper";
import Authenticator from "../layouts/Authenticator";
import AIChat from "../pages/ai/AIChat";

export const AIRoutes = (
  <Route path="/ai" element={<Authenticator element={<AILayoutWrapper />} />}>
    <Route index element={<AIChat />} />
  </Route>
);
