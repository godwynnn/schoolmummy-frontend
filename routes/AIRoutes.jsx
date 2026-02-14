import { Route } from "react-router-dom";
import AIChat from "../pages/ai/AIChat";
import AIDetail from "../pages/ai/AIDetail";
import Discover from "../pages/ai/Discover";
import Discovery from "../pages/ai/Discovery";

export const AIRoutes = (
  <Route path="/">
    <Route index element={<AIChat />} />
    <Route path="discover" element={<Discover />} />
    <Route path="d/:did" element={<Discovery />} />
    <Route path="c/:RoomId" element={<AIDetail />} />
  </Route>
);
