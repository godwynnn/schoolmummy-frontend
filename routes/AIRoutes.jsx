import { Route } from "react-router-dom";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import AIChat from "../pages/ai/AIChat";
import AIDetail from "../pages/ai/AIDetail";
import ChatHistory from "../pages/ai/components/ChatHistory";

export const AIRoutes = (
  <Route
    path="/"
    element={<MainLayoutWrapper rightSidebarComponents={<ChatHistory />} />}
  >
    <Route index element={<AIChat />} />
    <Route path="c/:RoomId" element={<AIDetail />} />
  </Route>
);
