import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Plan from "../../components/Plan";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useUserContext } from "../../contexts/UserContext";
import { POST } from "../../utils/request";
import useResizeObserver from "use-resize-observer";
import Button from "../../components/Button";
import toastMessage from "../../utils/toast";

function Upgrade() {
  document.title = "Choose Plan - SchoolMummy";
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { setPlan, plan } = usePlanContext();
  const params = new URLSearchParams(window.location.search);
  const planQueryName = params.get("name");

  const plans = [
    {
      name: "Basic",
      price: "4,000",
      features: [
        [
          "Upload reports",
          "Add 1 School",
          "Add Unlimited Campuses",
          "Report Checking",
          "Unlimited No. of Students",
          "Report Checking with PIN",
        ],
        ["Attendance Marking", "Accept Admission", "Job Market", "E-Classroom"],
      ],
    },
    {
      name: "Premium",
      price: "6,000",
      features: [
        [
          "Upload reports",
          "Add Unlimited No. of Schools",
          "Add Unlimited No. of Campuses",
          "Report Checking",
          "Unlimited No. of Students",
          "Report Checking with PIN",
          "Attendance Marking",
          "Accept Admission",
          "Job Market",
          "E-Classroom",
        ],
        [],
      ],
    },
  ];

  const [selected, setSelected] = useState(plans[1]);

  useEffect(() => {
    if (planQueryName){
      if(planQueryName.toLowerCase()== 'free') {
        navigate('/')
      }
      else{

        setSelected(() =>
          plans.filter(
            (plan) => plan.name.toLowerCase() == planQueryName.toLowerCase()
          )[0] || plans[1]
        );
      }
    }
  }, [planQueryName]);

  const submitUserPlan = (plan) => {
    setIsLoading(() => true);

    POST({ url: "/account/plan", body: { name: plan || selected.name } })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Plan set successfully");
          if (response.plan) {
            setPlan(() => response.plan);
            localStorage.setItem("plan", JSON.stringify(response.plan));
            navigate("/");
          }
          setIsLoading(() => false);
        } else if (response.error) {
          setIsLoading(() => false);
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };
  const { ref, width, height } = useResizeObserver();
  return (
    <section className="relative" ref={ref}>
      <div className="mt-10">
        <p className="md:text-4xl text-xl font-semibold text-center">Choose Plan</p>
      </div>
      <div className="flex flex-wrap gap-5 justify-center mt-10 lg:pb-52">
        <div className="text-left md:hidden">
          <p className="text-xs p-2 rounded-xl border border-blue-500 mt-5 ">
            By subscribing, you agree to our{" "}
            <a href="" className="font-semibold underline" target="_blank">
              Purchaser Terms of Service.{" "}
            </a>
            Subscriptions auto-renew until canceled. Cancel anytime, at least 24
            hours prior to renewal to avoid additional charges. Manage your
            subscription through the platform you subscribed on.
          </p>
        </div>
        {/* <Plan
          name={"Starter"}
          price={"Free Forever"}
          features={starterPlanFeatures}
        ></Plan> */}
        {plans.map((planProp) => (
          <Plan
            selected={selected}
            setSelected={setSelected}
            planProp={planProp}
            key={planProp.name}
          >
            {!(plan?.name.toLowerCase() == planProp.name.toLowerCase()) && (
              <Button
                text={"Subscribe Now"}
                to={"/pay/make-payment"}
                className={"w-full mt-2 lg:hidden"}
                onClick={() => {
                  submitUserPlan(planProp.name);
                }}
              />
            )}
          </Plan>
        ))}
      </div>

      <div
        className="border-t border-t-neutral-300 h-52 fixed w-full bg-white bottom-0 md:flex-row hidden md:flex gap-5 p-4 justify-center"
        style={{ width: width }}
      >
        <div>
          <p className="font-semibold text-xl">{selected.name}</p>
          <p className="font-semibold text-4xl mt-3">NGN {selected.price}</p>
          <p>Billed monthly</p>
        </div>
        <div className="text-center">
          <Button
            text={"Subscribe Now"}
            to={"/pay/make-payment"}
            className={"w-full"}
            onClick={submitUserPlan}
          />
          <div className="w-lg text-left">
            <p className="text-xs p-2 rounded-xl border border-blue-500 mt-5">
              By subscribing, you agree to our{" "}
              <a href="" className="font-semibold" target="_blank">
                Purchaser Terms of Service.{" "}
              </a>
              Subscriptions auto-renew until canceled. Cancel anytime, at least
              24 hours prior to renewal to avoid additional charges. Manage your
              subscription through the platform you subscribed on.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Upgrade;
