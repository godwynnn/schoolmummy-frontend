import React from "react";
import { Outlet } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Spinner from "../Spinner";
import SideNav from "../Sidenav";
import { useUserContext } from "../../contexts/UserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { InputAdornment, InputBase } from "@mui/material";
import { SearchOutlined } from "@mui/icons-material";
import { styles } from "../../utils/styles";
import LinkButton from "../LinkButton";

function LayoutContainer({
  menuItems,
  userAccountMenuItems,
  Header,
  hideSideBar,
  className,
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
          className="fixed z-10  lg:ml-78"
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
        <div className="flex-row flex">
          <div
            className={`${
              hideSideBar ? "hidden" : "hidden lg:block w-78"
            } fixed z-20`}
          >
            <SideNav menuItems={menuItems}></SideNav>
          </div>
          <div
            className=" relative flex-1 lg:ml-78 border-r min-h-screen border-neutral-100"
            ref={headerWidthRef}
          >
            <div className="mt-16" ref={ref}>
              <div className={`pb-32  ${className}`}>
                {user != null && !user && (
                  <div className="p-5">
                    <div className="p-4 border border-neutral-300 rounded-2xl w-full ">
                      <p className="font-bold text-2xl">
                        Login now to Join our Community
                      </p>

                      <p className="text-sm mt-3">
                        Share your thoughts with our community
                      </p>

                      <LinkButton
                        text={"Login"}
                        to={"/auth/login"}
                        className={"mt-3"}
                      />
                    </div>
                  </div>
                )}
                <Outlet></Outlet>
              </div>
            </div>
            {/* <Footer></Footer> */}
          </div>
          <div>
            <div
              className={`${
                hideSideBar
                  ? "hidden"
                  : "hidden lg:block w-78 min-h-screen relative"
              } z-20`}
            >
              <div className={`fixed bg-white z-10 w-78 `}>
                <div className=" p-3">
                  <InputBase
                    fullWidth
                    style={{ padding: "5px", ...styles }}
                    className="bg-blue-50 rounded-full"
                    placeholder="Search Community"
                    id="input-with-icon-adornment"
                    startAdornment={
                      <InputAdornment position="start" className="ml-2">
                        <SearchOutlined />
                      </InputAdornment>
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LayoutContainer;
