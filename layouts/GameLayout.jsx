import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalculateOutlined,
  CreditCard,
  DiamondOutlined,
  Gamepad,
  GamepadOutlined,
  PersonOutline,
  PlusOneOutlined,
  Settings,
} from "@mui/icons-material";
import { useUserContext } from "../contexts/UserContext";
import GameContextProvider from "../contexts/game/GameContex";
import ThemeContextProvider from "../contexts/game/ThemeContext";
import GameLayoutContainer from "../components/games/GameLayoutContainer";
import GameHeader from "../components/games/GameHeader";

function GameLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);

  // useEffect(() => {
  //   if (user && !plan) {
  //     navigate("/upgrade");
  //   }
  // },);

  const menuItems = [
    { title: "Basic", icon: GamepadOutlined, to: "/games" },
    { title: "Settings", icon: Settings, to: "/games/settings" },
    // { title: "Advanced", icon: CalculatorIcon, to: "/upgrade" },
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
