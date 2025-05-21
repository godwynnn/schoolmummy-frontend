import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { CheckCircle, CheckCircleOutline } from "@mui/icons-material";
import React from "react";
import LinkButton from "./LinkButton";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import { GET, POST } from "../utils/request";
import toastMessage from "../utils/toast";
import { useUserContext } from "../contexts/UserContext";
import { usePlanContext } from "../contexts/PlanContext";

function Plan({ name, price, features }) {
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { setPlan } = usePlanContext();
  const { user } = useUserContext();

  const setAdminPlan = () => {
    setIsLoading(() => true);

    POST({ url: "/account/plan", body: { name: name } })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Plan set successfully");
          GET({ url: "/account/plan" })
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

    // else {
    //   POST({ url: "/pay/payment", body: paymentData })
    //     .then((response) => {
    //       if (response.status == "success") {
    //         setIsLoading(() => true);
    //         POST({
    //           url: "/pay/subscribe",
    //           body: { reference: response.payment.reference },
    //         }).then((response) => {
    //           if (response.status == "success") {
    //             navigate(`/pay/make-payment/${response.payment.reference}`);
    //           } else if (response.error) {
    //             toastMessage("error", response.error);
    //           }
    //           setIsLoading(() => false);
    //         });
    //       } else if (response.error) {
    //         toastMessage("error", response.error);
    //       }
    //       setIsLoading(() => false);

    //     })
    //     .catch((error) => {
    //       toastMessage("error", error);
    //       setIsLoading(() => false);
    //     });
    // }
  };
  return (
    <div className="w-full md:w-[45%]  lg:w-[31%] p-4 bg-white border border-neutral-200 rounded-3xl sm:p-5  ">
      <div className="text-center">
        <h5 className="mb-4 text-xl font-medium text-gray-500 ">{name}</h5>
      {name.toLowerCase() == "starter" ? (
        <div className="text-gray-900 ">
          <span className="text-3xl font-semibold">Free Forever</span>
        </div>
      ) : (
        <div className="flex items-center justify-center text-gray-900 ">
          <span className="text-3xl font-semibold">₦</span>
          <span className="text-4xl font-bold tracking-tight">{price}</span>
          <span className="ms-1 text-xl font-normal text-gray-500 ">
            /month
          </span>
        </div>
      )}
        </div>
      <ul role="list" className="space-y-3 my-7 text-xs bg-blue-50 p-5 rounded-3xl">
        {features
          ? features[0]?.map((feature, index) => (
              <li className="flex items-center" key={index}>
                <CheckCircle fontSize="10" className="text-blue-700" />
                <span className="leading-tight text-gray-500  ms-3">
                  {feature}
                </span>
              </li>
            ))
          : false}
        {features
          ? features[1]?.map((feature, index) => (
              <li className="flex items-center" key={index}>
                <CheckCircleOutline fontSize="10" className="text-gray-700" />
                <span className="leading-tight text-gray-500  ms-3">
                  {feature}
                </span>
              </li>
            ))
          : false}
      </ul>
      <div className="text-center">
        <Button
          text={"Choose Plan"}
          to={"/pay/make-payment"}
          className={"w-full"}
          onClick={setAdminPlan}
        />
      </div>
    </div>
  );
}

export default Plan;
