import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { UseUserContext } from "../contexts/UserContext";
import SideNav from "../components/admin/Sidenav";
import toastMessage from "../utils/toast";
import useResizeObserver from "use-resize-observer";
import { UsePlanContext } from "../contexts/admin/PlanContext";
import { GET } from "../utils/request";
import Header from "../components/admin/Header";

function AdminLayout() {
  const { user } = UseUserContext();
  const { plan, setPlan } = UsePlanContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    } else {
      if (!user.is_admin) {
        navigate("/auth/login");
        toastMessage("error", "You cannot access the requested page");
      }
    }
  }, [user]);

  useEffect(() => {
    GET({ url: "/admin/plan" })
      .then((response) => {
        if (response.status == "success") {
    
          if (!response.plan) {
            navigate("/admin/choose-plan");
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

  return (
    <>
      <div className="flex flex-row">
        <div className=" hidden md:block">
          <SideNav></SideNav>
        </div>

        <div className="h-screen bg-gray-100 w-full relative flex-1">
          <Header mode={"primary"}></Header>
          <div className="mt-16 p-5 overflow-hidden" ref={ref}>
            <div
              className={`overflow-y-auto h-full pb-40 flex flex-col fixed bg-white p-5 rounded-4xl`}
              style={{
                width: width,
              }}
            >
              <Outlet></Outlet>
            </div>
          </div>
          {/* <Footer></Footer> */}
        </div>
      </div>
    </>
  );
}

export default AdminLayout;
