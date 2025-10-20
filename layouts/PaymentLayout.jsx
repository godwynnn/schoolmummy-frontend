import { Outlet } from "react-router-dom";
import Spinner from "../components/Spinner";
import { useLoadingContext } from "../contexts/LoadingContext";

function PaymentLayout() {
  const { isLoading } = useLoadingContext();
  return (
    <div className="h-full bg-white">
      <div className="p-5">
        <img src="/images/logo-full-h.png" className="w-52 md:w-60" alt="" />
      </div>
      <Spinner loading={isLoading} className={"lg:ml-56"} />

      <Outlet></Outlet>
    </div>
  );
}

export default PaymentLayout;
