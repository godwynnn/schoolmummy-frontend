import {
  ColorLensRounded,
  Settings,
  VolumeUpOutlined,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useGameContext } from "../../contexts/game/GameContex";
import { useThemeContext } from "../../contexts/game/ThemeContext";
import { useUserContext } from "../../contexts/UserContext";
import UserAccountMenu from "../UserAccountMenu";
import GameMobileSideBar from "./GameMobileSideBar";

export default function GameHeader({ menuItems, userAccountMenuItems }) {
  const { user, setUser } = useUserContext();
  const { theme, setTheme } = useThemeContext();
  const { game, setGame } = useGameContext();
  return (
    <div
      className={`p-3 text-black justify-between items-center flex-row flex flex-1 w-full z-10 h-16`}
    >
      <audio
        src={`/audio/game-${game.audio}.mp3`}
        className="hidden"
        controls
        autoPlay
        muted={game.is_muted}
        loop
      ></audio>
      <div className="flex-row w-full flex justify-between relative items-center">
        <GameMobileSideBar menuItems={menuItems} />
        <div className="flex gap-5">
          <div className="flex items-center hover:bg-teal-800 bg-teal-700 justify-center rounded-full h-10 w-10 cursor-pointer">
            <Link to={"/games/settings"}>
              <Settings htmlColor="white" />
            </Link>
          </div>
          <div className="flex items-center hover:bg-amber-800 bg-amber-700 justify-center rounded-full h-10 w-10 cursor-pointer">
            <ColorLensRounded
              htmlColor="yellow"
              onClick={() => setTheme((current) => current + 1)}
            />
          </div>
          <div className="flex items-center hover:bg-purple-800 shadow-xl bg-purple-700 justify-center rounded-full h-10 w-10 cursor-pointer">
            <VolumeUpOutlined
              htmlColor="white"
              onClick={() =>
                setGame((current) => ({
                  ...current,
                  is_muted: !current.is_muted,
                }))
              }
            />
          </div>

          <UserAccountMenu menuItems={userAccountMenuItems} />
        </div>
      </div>
    </div>
  );
}
