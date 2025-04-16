import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { CheckCircle, CheckCircleOutline } from "@mui/icons-material";
import React from "react";
import LinkButton from "../LinkButton";
import Button from "../Button";
import { useNavigate } from "react-router-dom";
import { UseLoadingContext } from "../../contexts/LoadingContext";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { UsePlanContext } from "../../contexts/admin/PlanContext";
import { UseUserContext } from "../../contexts/UserContext";

function Plan({ name, price, features }) {
  const navigate = useNavigate();
  const { setIsLoading } = UseLoadingContext();
  const { setPlan } = UsePlanContext();
  const { user } = UseUserContext();
  const paymentData = {
    amount: 5000,
    purpose: "Premium Subscription",
    user: user.id,
  };

  const setAdminPlan = () => {
    setIsLoading(() => true);
    if (name.toLowerCase() == "free") {
      POST({ url: "/admin/plan", body: { name: "free" } })
        .then((response) => {
          if (response.status == "success") {
            toastMessage("success", "Plan set successfully");
            GET({ url: "/admin/plan" })
              .then((response) => {
                if (response.status == "success") {
                  if (response.plan) {
                    setPlan(() => response.plan);
                    localStorage.setItem("plan", JSON.stringify(response.plan));
                    navigate("/admin/dashboard");
                  }
                } else if (response.error) {
                  toastMessage("error", response.error);
                }
              })
              .catch((error) => {
                toastMessage("error", error);
              });
          } else if (response.error) {
            toastMessage("error", response.error);
          }
          setIsLoading(() => false);
        })
        .catch((error) => {
          toastMessage("error", error);
          setIsLoading(() => false);
        });
    } else {
      POST({ url: "/pay/payment", body: paymentData })
        .then((response) => {
          if (response.status == "success") {
            setIsLoading(() => true);
            POST({
              url: "/pay/subscribe",
              body: { reference: response.payment.reference },
            }).then((response) => {
              if (response.status == "success") {
                navigate(`/pay/make-payment/${response.payment.reference}`);
              } else if (response.error) {
                toastMessage("error", response.error);
              }
              setIsLoading(() => false);
            });
          } else if (response.error) {
            toastMessage("error", response.error);
          }
          setIsLoading(() => false);

        })
        .catch((error) => {
          toastMessage("error", error);
          setIsLoading(() => false);
        });
    }
  };
  return (
    <div className="w-full max-w-sm p-4 bg-white border border-black rounded-lg shadow-lg sm:p-8 dark:bg-gray-800 dark:border-gray-700">
      <h5 className="mb-4 text-xl font-medium text-gray-500 dark:text-gray-400">
        {name}
      </h5>
      <div className="flex items-baseline text-gray-900 dark:text-white">
        <span className="text-3xl font-semibold">₦</span>
        <span className="text-4xl font-bold tracking-tight">{price}</span>
        <span className="ms-1 text-xl font-normal text-gray-500 dark:text-gray-400">
          /month
        </span>
      </div>
      <ul role="list" className="space-y-5 my-7">
        {features
          ? features[0]?.map((feature, _) => (
              <li className="flex items-center">
                <CheckCircle fontSize="10" className="text-blue-700" />
                <span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
                  {feature}
                </span>
              </li>
            ))
          : false}
        {features
          ? features[1]?.map((feature, _) => (
              <li className="flex items-center">
                <CheckCircleOutline fontSize="10" className="text-gray-700" />
                <span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
                  {feature}
                </span>
              </li>
            ))
          : false}
      </ul>

      <Button
        text={"Choose Plan"}
        to={"/pay/make-payment"}
        className={"w-full"}
        onClick={setAdminPlan}
      ></Button>
    </div>
  );
}

export default Plan;
