import { useEffect } from "react";
import toast from "react-hot-toast";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../components/CircularLoading";
import Spinner from "../components/Spinner";
import { AnonymousUserContextProvider } from "../contexts/AnonymousUserContext";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useNavContext } from "../contexts/NavContext";
import { useUserContext } from "../contexts/UserContext";
import SplashScreen from "../pages/SplashScreen";

function AuthLayout() {
  const { isLoading } = useLoadingContext();
  const navigate = useNavigate();

  const { navProp, setNavProp } = useNavContext();
  const { ref, width, height } = useResizeObserver();
  const { user } = useUserContext();
  const { search } = useLocation();
  const URLObject = new URLSearchParams(search);
  const next = URLObject.get("next");
  useEffect(() => {
    if (next) setNavProp(() => ({ next: next }));
  }, []);

  useEffect(() => {
    if (user == null) return;
    else if (user) {
      toast.success("You are already logged in");
      navigate(next || "/");
    }
  }, [user]);

  return user != null ? (
    !user ? (
      <AnonymousUserContextProvider>
        <div className="h-full py-12" ref={ref}>
          <Spinner loading={isLoading} width={width} />
          <div className="flex flex-1 flex-col justify-center sm:mx-auto w-full md:w-md md:border p-5  border-neutral-200 rounded-2xl">
            <div className="mb-15">
              <img
                alt="SchoolMummy"
                src="/images/logo.png"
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
    ) : (
      <CircularLoading />
    )
  ) : (
    <SplashScreen />
  );
}

export default AuthLayout;
