import React, { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Spinner from "../components/Spinner";
import { useLoadingContext } from "../contexts/LoadingContext";
import useResizeObserver from "use-resize-observer";
import { useNavContext } from "../contexts/NavContext";
import { AnonymousUserContextProvider } from "../contexts/AnonymousUserContext";

function AuthLayout() {
  const { isLoading } = useLoadingContext();
  const { navProp, setNavProp } = useNavContext();
  const { ref, width, height } = useResizeObserver();
  const { search } = useLocation();
  const URLObject = new URLSearchParams(search);
  const next = URLObject.get("next");
  useEffect(() => {
    if (next) setNavProp(() => ({ next: next }));
  }, []);
  return (
    <AnonymousUserContextProvider>
      <div className="h-full py-12" ref={ref}>
        <Spinner loading={isLoading} width={width} />
        <div className="flex flex-1 flex-col justify-center sm:mx-auto w-full md:w-md md:border p-5  border-neutral-200 rounded-2xl">
          <div className="mb-15">
            <img
              alt="SchoolMummy"
              src="/images/logo-full-h.png"
              className="mx-auto h-10 w-auto"
            />
          </div>

          <Outlet></Outlet>

          <div className="flex flex-row gap-3 items-center justify-center mt-20 text-xs">
            <Link to={"/privacy"}>Privacy Policy</Link> <span>|</span>
            <Link to={"/terms"}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </AnonymousUserContextProvider>
  );
}

export default AuthLayout;
