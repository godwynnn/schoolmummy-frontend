import Box from "@mui/material/Box";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { Menu } from "lucide-react";
import * as React from "react";
import SideNav from "./Sidenav";

export default function MobileSideBar({ menuItems }) {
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
      sx={{ width: anchor === "top" || anchor === "bottom" ? "auto" : 300 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <SideNav
        toggleDrawer={() => toggleDrawer("left", false)}
        menuItems={menuItems}
      ></SideNav>
    </Box>
  );

  return (
    <div className="">
      <React.Fragment key={"left"}>
        <span
          onClick={toggleDrawer("left", true)}
          className="hover:bg-gray-100 cursor-pointer h-10  flex items-center justify-center p-0 w-10 rounded-full"
        >
          <Menu className="text-gray-700" size={20} strokeWidth={3} />
        </span>
        <SwipeableDrawer
          anchor={"left"}
          open={state["left"]}
          onClose={toggleDrawer("left", false)}
          onOpen={toggleDrawer("left", true)}
          className="w-72"
        >
          {list("left")}
        </SwipeableDrawer>
      </React.Fragment>
    </div>
  );
}
