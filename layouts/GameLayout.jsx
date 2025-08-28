import {
  CreditCard,
  GamepadOutlined,
  PersonOutline,
  Settings,
} from "@mui/icons-material";
import GameContextProvider from "../contexts/game/GameContex";
import ThemeContextProvider from "../contexts/game/ThemeContext";
import GameLayoutContainer from "../components/games/GameLayoutContainer";
import GameHeader from "../components/games/GameHeader";

function GameLayout() {
  const menuItems = [
    { title: "Basic", icon: GamepadOutlined, to: "/games" },
    { title: "Settings", icon: Settings, to: "/games/settings" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
    { title: "Billing", icon: CreditCard, to: "/account/billing" },
  ];

  return (
    <>
      <GameContextProvider>
        <ThemeContextProvider>
          <GameLayoutContainer
            menuItems={menuItems}
            Header={GameHeader}
            userAccountMenuItems={userAccountMenuItems}
            hideSideBar={false}
          />
        </ThemeContextProvider>
      </GameContextProvider>
    </>
  );
}

export default GameLayout;
