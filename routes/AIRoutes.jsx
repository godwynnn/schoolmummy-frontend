import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import AIChat from "../pages/ai/AIChat";
import AIDetail from "../pages/ai/AIDetail";


export const AIRoutes = (
  <Route path="/" element={<Authenticator element={<MainLayoutWrapper />} />}>
    <Route index element={<AIChat />} />
    <Route path="c/:id" element={<AIDetail />} />
  </Route>
);
