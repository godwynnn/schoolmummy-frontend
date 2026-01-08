import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Button from "../../../components/Button";
import Plan from "../../../components/Plan";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import { POST } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

function Upgrade() {
  document.title = "Choose Plan - SchoolMummy";
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { setPlan, plan } = usePlanContext();
  const params = new URLSearchParams(window.location.search);
  const planQueryName = params.get("name");

  document.title = "Choose Plan - SchoolMummy"
  const plans = [
    {
      name: "StudentLite",
      price: "3,000",
      features: [
        [
          "AI-Generated Practice Questions",
          "AI Homework Assistance",
          "AI Answer Explanations",
          "Smart Study Recommendations",
          "Computer Based Tests (Limited)",
          "Learning Progress Tracking",
          "Daily AI Usage Limits",
        ],
      ],
    },
    {
      name: "StudentPro",
      price: "5,000",
      features: [
        [
          "Everything in StudentLite",
          "Higher AI Usage Limits",
          "Advanced AI Performance Analytics",
          "Detailed Progress & Insights",
          "Computer Based Tests (More usage)",
          "AI-Powered Revision Summaries",
          "Priority AI Responses",
        ],
      ],
    },
    {
      name: "Basic",
      price: "7,000",
      features: [
        [
          "Everything in StudentPro",
          "Reporting system",
          "Attendance Marking",
          "1 School only",
          "Unlimited Campuses",
          "Unlimited No. of Students",
          "E-Classroom",
          "Student/Teacher ID cards",
        ],
      ],
    },
    {
      name: "Standard",
      price: "11,000",
      features: [
        [
          "Everthing in Basic plan",
          "Unlimited No. of Schools",
          "Online Learning Modules",
          "Computer Based Test",
        ],
      ],
    },
  ];

  const [selected, setSelected] = useState(plans[3]);

  useEffect(() => {
    if (planQueryName) {
      if (planQueryName.toLowerCase() == "free") {
        navigate("/");
      } else {
        setSelected(
          () =>
            plans.find(
              (plan) => plan.name.toLowerCase() == planQueryName.toLowerCase()
            ) || plans[1]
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
            // localStorage.setItem("plan", JSON.stringify(response.plan));
            navigate("/account?tab=billing");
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
        <p className="md:text-4xl text-xl font-semibold text-center">
          Choose Plan
        </p>
      </div>
      <div className="text-left bg-gray-100 md:hidden">
        <p className="text-xs p-2 rounded-xl border border-blue-500 mt-5 ">
          By subscribing, you agree to our{" "}
          <a href="" className="font-semibold underline" target="_blank">
            Purchaser Terms of Service.{" "}
          </a>
          Subscriptions auto-renew until canceled. Cancel anytime, at least 24
          hours prior to renewal to avoid additional charges.
        </p>
      </div>
      <div className="flex flex-col items-center mt-10 lg:pb-52 w-full justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full gap-4">
          {plans.map((planProp) => (
            <Plan
            currentPlan = {plan}
              selected={selected}
              setSelected={setSelected}
              planProp={planProp}
              key={planProp.name}
            >
              {!(plan?.name.toLowerCase() == planProp.name.toLowerCase()) && (
                <Button
                  text={"Subscribe Now"}
                  // to={"/pay/make-payment"}
                  className={"w-full mt-2 md:hidden"}
                  onClick={() => {
                    submitUserPlan(planProp.name);
                  }}
                />
              )}
            </Plan>
          ))}
        </div>
      </div>

      <div
        className="border-t border-t-neutral-300 h-40 left-0 fixed w-full bg-white bottom-0 md:flex-row hidden md:flex gap-5 p-4 justify-center"
      >
        <div>
          <p className="font-semibold text-xl">{selected.name}</p>
          <p className="font-semibold text-4xl mt-3">NGN {selected.price}</p>
          <p>Billed monthly</p>
        </div>
        <div className="text-center">
          <Button
            text={"Subscribe Now"}
            // to={"/pay/make-payment"}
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
              24 hours prior to renewal to avoid additional charges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Upgrade;
