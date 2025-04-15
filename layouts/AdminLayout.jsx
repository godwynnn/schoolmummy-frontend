import React, { useEffect } from "react";
import Header from "../components/Header";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { CartContextProvider } from "../contexts/CartContext";
import { CartNavContextProvider } from "../contexts/CartNavContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ProductsContextProvider } from "../contexts/ProductsContext";
import { UseUserContext } from "../contexts/UserContext";
import SideNav from "../components/admin/Sidenav";
import { SchoolsContextProvider } from "../contexts/admin/SchoolsContext";
import toastMessage from "../utils/toast";
import useResizeObserver from "use-resize-observer";
import { PlanContextProvider, UsePlanContext } from "../contexts/admin/PlanContext";

function AdminLayout() {
  const { user } = UseUserContext();
  const { plan } = UsePlanContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    } else {
      if (!user.is_admin) {
        navigate("/auth/login");
        toastMessage("error", "You cannot access the requested page");
      }

      if (!plan) {
        navigate("/admin/choose-plan");
      }
    }
  }, [user]);
  const { ref, width, height } = useResizeObserver();

  return (
    <>
    <PlanContextProvider>
      <SchoolsContextProvider>
        <div className="flex flex-row">
          <div className=" hidden md:block">
            <SideNav></SideNav>
          </div>

          <div className="h-screen bg-gray-100 w-full relative flex-1">
            <Header mode={"primary"}></Header>
            <div className="mt-16 p-10 overflow-hidden" ref={ref}>
              <div
                className={`overflow-y-auto h-full pb-40 flex flex-col fixed bg-white rounded-4xl p-5`}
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
      </SchoolsContextProvider>
      </PlanContextProvider>
    </>
  );
}

export default AdminLayout;
