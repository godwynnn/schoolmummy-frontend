import { Outlet } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { useLoadingContext } from "../contexts/LoadingContext";
import SideNav from "./Sidenav";
import Spinner from "./Spinner";

function LayoutContainer({
  menuItems,
  menuHeader,
  userAccountMenuItems,
  rightSidebarComponent,
  Header,
  hideSideBar,
  className,
}) {
  const {
    ref: headerWidthRef,
    width: headerWidth,
    height: headerHeight,
  } = useResizeObserver();

  const { isLoading } = useLoadingContext();

  return (
    <div>
      <Spinner loading={isLoading} className={"z-[1000]"} />

      <div className="w-full flex flex-row">
        {/* LEFT SIDEBAR */}
        {!hideSideBar && (
          <div className="hidden lg:block w-72 bg-gray-50 min-h-screen fixed z-40 border-r border-neutral-200">
            <SideNav menuItems={menuItems} menuHeader={menuHeader} />
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        <div
          className={`flex flex-col relative flex-1 ${
            hideSideBar ? "" : "lg:ml-72"
          }`}
          ref={headerWidthRef}
        >
          {/* HEADER */}
          <div className="h-16">
            <div
              className="fixed z-40"
              style={{
                width: headerWidth,
              }}
            >
              <Header
                menuTitle={menuHeader}
                menuItems={menuItems}
                userAccountMenuItems={userAccountMenuItems}
                hideSideBar={hideSideBar}
              />
            </div>
          </div>

          {/* BODY WITH OUTLET + SIDEBAR */}
          <div className={`${className} flex flex-row flex-1 relative`}>
            {/* OUTLET LEFT SIDE */}
            <div className="flex-1 min-w-0 ">
              <div className="bg-white">

              <Outlet />
              </div>
            </div>

            {/* RIGHT SIDEBAR */}
            {/* <div className="hidden xl:block w-72 relative">
              <div className="border-l border-gray-200 h-screen sticky top-16 overflow-y-auto">
                {rightSidebarComponent}
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LayoutContainer;
