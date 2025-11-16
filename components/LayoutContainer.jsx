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
    <div className={``} aria-disabled={1}>
      <Spinner loading={isLoading} width={headerWidth} className={"z-[1000]"} />
      <div className="w-full flex flex-row">
        <div
          className={`${
            hideSideBar ? "hidden" : "hidden lg:block w-64 min-h-screen "
          } z-40`}
        >
          <div
            className={`hidden lg:block w-64 bg- min-h-screen  md:border-r md:border-r-neutral-200
          } fixed z-40`}
          >
            <SideNav menuItems={menuItems} menuHeader={menuHeader}></SideNav>
          </div>
        </div>
        <div className="flex flex-col relative flex-1">
          <div className=" relative flex-1">
            <div className={`${className} md:flex md:flex-row relative `}>
              <div className="h-16">
                <div
                  className="fixed z-40"
                  style={{
                    width: headerWidth,
                  }}
                >
                  <Header
                    menuItems={menuItems}
                    userAccountMenuItems={userAccountMenuItems}
                    hideSideBar={hideSideBar}
                  />
                </div>
              </div>
              <div className="flex-1 relative flex-row flex" ref={headerWidthRef}>
                <Outlet></Outlet>
                <div className="w-80 hidden xl:block relative">
                  <div className="border-l border-gray-200 h-screen fixed pt-16 overflow-y-auto ">
                    {rightSidebarComponent}
                  </div>
                </div>
              </div>
            </div>
            {/* <Footer></Footer> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LayoutContainer;
