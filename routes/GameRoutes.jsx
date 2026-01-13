import { Route } from "react-router-dom";
import MatchTheSum from "../components/games/MatchTheSum";
import SortTheNumbers from "../components/games/SortTheNumbers";
import AdditionGame from "../components/games/basic/AdditionGame";
import DivisionGame from "../components/games/basic/DivisionGame";
import MultiplicationGame from "../components/games/basic/MultiplicationGame";
import SubtractionGame from "../components/games/basic/SubtractionGame";
import Authenticator from "../layouts/Authenticator";
import GameLayout from "../layouts/GameLayout";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import Basic from "../pages/games/Basic";
import GameSettings from "../pages/games/GameSettings";
import Games from "../pages/games/Games";
import Adventure from "../pages/games/basic/Adventure";
import DragAndDrop from "../pages/games/basic/DragAndDrop";

const GameRoutes = (
  <Route
    path="/games"
    element={<Authenticator element={<GameLayout />} />}
  >
    <Route index element={<Games />} />
    <Route path="businessgo" element={<Basic />} />
    <Route path="basic/adventure" element={<Adventure />} />
    <Route path="basic/drag-and-drop" element={<DragAndDrop />} />
    <Route path="basic/match-the-sum" element={<MatchTheSum />} />
    <Route path="basic/sort-the-numbers" element={<SortTheNumbers />} />
    <Route path="basic/addition" element={<AdditionGame />} />
    <Route path="basic/subtraction" element={<SubtractionGame />} />
    <Route path="basic/multiplication" element={<MultiplicationGame />} />
    <Route path="basic/division" element={<DivisionGame />} />
    <Route path="settings" element={<GameSettings />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default GameRoutes;
