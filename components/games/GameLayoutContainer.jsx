import React from "react";
import { Outlet } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Spinner from "../Spinner";
import { useLoadingContext } from "../../contexts/LoadingContext";
import GameSideNav from "./GameSidenav";
import { useThemeContext } from "../../contexts/game/ThemeContext";

function GameLayoutContainer({
  menuItems,
  userAccountMenuItems,
  Header,
  hideSideBar,
}) {
  const { ref, width, height } = useResizeObserver();
  const {
    ref: headerWidthRef,
    width: headerWidth,
    height: headerHeight,
  } = useResizeObserver();
  const { isLoading } = useLoadingContext();
  const { theme } = useThemeContext();

  return (
    <div
      className="flex flex-row h-screen"
      style={{ backgroundImage: `url(/images/game/bg-${theme}.jpg)`,backgroundSize:'cover' }}
      ref={ref}
    >
      <div
        className="h-full fixed bg-black opacity-30"
        style={{
          width: width,
        }}
      ></div>
      <Spinner loading={isLoading} width={headerWidth} className={"lg:ml-40"} />

      <div
        className={`${
          hideSideBar ? "hidden" : "hidden lg:block w-40"
        } fixed z-20`}
      >
        <GameSideNav menuItems={menuItems} />
      </div>

      <div className=" relative flex-1 lg:ml-40 h-screen" ref={headerWidthRef}>
        <div
          className="fixed z-10"
          style={{
            width: headerWidth,
          }}
        >
          <Header
            menuItems={menuItems}
            userAccountMenuItems={userAccountMenuItems}
          />
        </div>
        <div className="pt-32 p-5" >
          <div>
            <Outlet></Outlet>
          </div>
        </div>
        {/* <Footer></Footer> */}
      </div>
    </div>
  );
}

export default GameLayoutContainer;
