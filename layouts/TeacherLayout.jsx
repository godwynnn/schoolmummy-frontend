import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { UseUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import useResizeObserver from "use-resize-observer";
import { UseTeacherPlanContext } from "../contexts/teacher/TeacherPlanContext";
import { GET } from "../utils/request";
import Header from "../components/teacher/Header";
import {
  BuildingOfficeIcon,
  ComputerDesktopIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";
import SideNav from "../components/Sidenav";

function TeacherLayout({ title }) {
  const { user } = UseUserContext();
  const { plan, setPlan } = UseTeacherPlanContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    } else {
      if (!user.is_teacher) {
        navigate("/auth/login");
        toastMessage("error", "You cannot access the requested page");
      }
    }
  }, [user]);

  useEffect(() => {
    GET({ url: "/teacher/plan" })
      .then((response) => {
        if (response.status == "success") {
          if (!response.plan) {
            navigate("/teacher/choose-plan");
          }
          setPlan(() => response.plan);
          // localStorage.setItem("plan", JSON.stringify(response.plan));
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  const { ref, width, height } = useResizeObserver();
  const { ref:headerWidthRef, width:headerWidth, height:headerHeight } = useResizeObserver();
  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/teacher/dashboard" },
    { title: "Schools", icon: BuildingOfficeIcon, to: "/teacher/schools" },
    { title: "CBT", icon: ComputerDesktopIcon, to: "/teacher/comingsoon" },
    { title: "E-Class", icon: HomeIcon, to: "/teacher/comingsoon" },
  ];
  return (
    <>
      <div className="flex flex-row">
        <div className="hidden md:block w-40 ">
          <SideNav menuItems={menuItems}></SideNav>
        </div>

        <div
          className="h-screen bg-gray-100 relative flex-1"
          ref={headerWidthRef}
        >
          <div className="fixed z-20" style={{
                width: headerWidth,
              }}>
            <Header mode={"primary"}></Header>
          </div>
          <div className="mt-16 md:p-5 overflow-hidden" ref={ref}>
            <div
              className={`overflow-y-auto h-full flex flex-col fixed bg-white md:rounded-4xl xl:px-32 px-5 pt-10 pb-32`}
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
    </>
  );
}

export default TeacherLayout;
