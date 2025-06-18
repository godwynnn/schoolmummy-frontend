import React from "react";
import { Outlet } from "react-router-dom";
import SideNav from "./Sidenav";
import useResizeObserver from "use-resize-observer";
import Spinner from "./Spinner";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useUserContext } from "../contexts/UserContext";

function LayoutContainer({
  menuItems,
  userAccountMenuItems,
  Header,
  hideSideBar,
  className
}) {
    const { user } = useUserContext();
  
  const { ref, width, height } = useResizeObserver();
  const {
    ref: headerWidthRef,
    width: headerWidth,
    height: headerHeight,
  } = useResizeObserver();
  const { isLoading } = useLoadingContext();

  return (
    <div className={`flex justify-center`}>
      <div className="lg:w-[1300px] w-full ">
        <Spinner
          loading={isLoading}
          width={headerWidth}
          className={"lg:ml-78"}
        />

        <div
          className={`${
            hideSideBar ? "hidden" : "hidden lg:block w-78 min-h-screen  md:border-r md:border-r-neutral-200 "
          } fixed z-20`}
        >
          <SideNav menuItems={menuItems}></SideNav>
        </div>

          <div
            className="fixed z-10  lg:ml-78"
            style={{
              width: headerWidth,
            }}
          >
            <Header
              menuItems={menuItems}
              userAccountMenuItems={userAccountMenuItems}
              hideSideBar = {hideSideBar}
            />
          </div>
        <div className=" relative flex-1 lg:ml-78" ref={headerWidthRef}>
          <div className="mt-16" ref={ref}>
            <div className={`pb-32  ${className}`}>
              <Outlet></Outlet>
            </div>
          </div>
          {/* <Footer></Footer> */}
        </div>
      </div>
    </div>
  );
}

export default LayoutContainer;
