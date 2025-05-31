import * as React from "react";
import Box from "@mui/material/Box";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { Bars3Icon } from "@heroicons/react/24/outline";
import GameSideNav from "./GameSidenav";

export default function GameMobileSideBar({ menuItems }) {
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event &&
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <Box
      className="bg-amber-900"
      sx={{ width: anchor === "top" || anchor === "bottom" ? "auto" : 150 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <GameSideNav menuItems={menuItems} />
    </Box>
  );

  return (
    <div>
      <React.Fragment key={"left"}>
        <div onClick={toggleDrawer("left", true)} className="flex items-center bg-amber-900 justify-center rounded-full h-10 w-10 cursor-pointer lg:hidden ">
          <Bars3Icon
            
            className="cursor-pointer text-amber-200"
            
            width={25}
          />
        </div>
        <SwipeableDrawer
          anchor={"left"}
          open={state["left"]}
          onClose={toggleDrawer("left", false)}
          onOpen={toggleDrawer("left", true)}
          className="md:hidden"
        >
          {list("left")}
        </SwipeableDrawer>
      </React.Fragment>
    </div>
  );
}
