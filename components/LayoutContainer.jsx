import { Outlet } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { useLoadingContext } from "../contexts/LoadingContext";
import SideNav from "./Sidenav";
import Spinner from "./Spinner";

function LayoutContainer({
  menuItems,
  userAccountMenuItems,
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
    <div className={`flex justify-center`} aria-disabled={1}>
      <div className="w-full ">
        <Spinner
          loading={isLoading}
          width={headerWidth}
          className={"lg:ml-56 z-[1000]"}
        />

        <div
          className={`${
            hideSideBar
              ? "hidden"
              : "hidden lg:block w-56 min-h-screen  md:border-r md:border-r-neutral-200 "
          } fixed z-40`}
        >
          <SideNav menuItems={menuItems}></SideNav>
        </div>

        <div
          className="fixed z-40  lg:ml-56"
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
        <div className=" relative flex-1 lg:ml-56" ref={headerWidthRef}>
          <div className="pt-16">
            <div className={`${className}`}>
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
