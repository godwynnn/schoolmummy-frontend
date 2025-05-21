import React from "react";
import { Outlet } from "react-router-dom";
import SideNav from "./Sidenav";
import useResizeObserver from "use-resize-observer";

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
  return (
    <div className="flex flex-row">
      <div className={`${hideSideBar ? "hidden" : "hidden md:block w-40"}`}>
        <SideNav menuItems={menuItems}></SideNav>
      </div>

      <div
        className="h-screen bg-gray-100 relative flex-1"
        ref={headerWidthRef}
      >
        <div
          className="fixed z-20"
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
            className={`overflow-y-auto h-full flex flex-col fixed bg-white md:rounded-4xl xl:px-32 px-5 pt-5 pb-32`}
            style={{
              width: width,
            }}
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
