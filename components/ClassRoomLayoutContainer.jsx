import { Outlet } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { useLoadingContext } from "../contexts/LoadingContext";
import SideNav from "./Sidenav";
import Spinner from "./Spinner";

function ClassRoomLayoutContainer({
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
    <div className={`flex justify-center h-screen overflow-hidden`} aria-disabled={1}>
      <div className="w-full ">
        <Spinner
          loading={isLoading}
          width={headerWidth}
          className={"lg:ml-78"}
        />

        <div
          className={`${
            hideSideBar
              ? "hidden"
              : "hidden lg:block w-78 min-h-screen  md:border-r md:border-r-neutral-200 "
          } fixed z-40`}
        >
          <SideNav menuItems={menuItems}></SideNav>
        </div>

        <div
          className="fixed z-40  lg:ml-78"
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
        <div className=" flex-1 lg:ml-78 mt-16 h-screen overflow-hidden" ref={headerWidthRef}>
          <div className="">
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

export default ClassRoomLayoutContainer;
