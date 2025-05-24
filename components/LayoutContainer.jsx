import React from "react";
import { Outlet } from "react-router-dom";
import SideNav from "./Sidenav";
import useResizeObserver from "use-resize-observer";
import Spinner from "./Spinner";
import { useLoadingContext } from "../contexts/LoadingContext";

function LayoutContainer({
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

  return (
    <div className="flex flex-row">
      <Spinner loading={isLoading} width={headerWidth} />

      <div
        className={`${
          hideSideBar ? "hidden" : "hidden md:block w-40"
        } fixed z-20`}
      >
        <SideNav menuItems={menuItems}></SideNav>
      </div>

      <div
        className="bg-gray-100 relative flex-1 md:ml-40"
        ref={headerWidthRef}
      >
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
        <div className="mt-16 md:p-5 overflow-hidden" ref={ref}>
          <div
            className={`overflow-y-auto h-full flex flex-col bg-white md:rounded-4xl px-5 pt-5 pb-32`}
            style={
              {
                // width: width,
              }
            }
          >
            {/* {
            title &&<div className="border-b border-b-gray-200 pb-3 mb-10 fixed bg-white"  style={{
            width: width-50,
          }}>
            <p className="text-lg">{title}</p>
          </div>
          }
           */}
            <Outlet></Outlet>
          </div>
        </div>
        {/* <Footer></Footer> */}
      </div>
    </div>
  );
}

export default LayoutContainer;
