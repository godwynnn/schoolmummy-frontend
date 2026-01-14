import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import Plan from "../../../components/Plan";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import { submitRequest } from "../../../utils/submitRequest";

function Upgrade() {
  document.title = "Choose Plan - SchoolMummy";

  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { setPlan, plan } = usePlanContext();

  const params = new URLSearchParams(window.location.search);
  const planQueryName = params.get("name");

  const plans = [
    {
      name: "StudentLite",
      price: "3,000",
      features: [
        [
          "AI-Generated Practice Questions",
          "AI Answer Explanations",
          "AI Performance summary",
          "Smart Study Recommendations",
          // "Computer Based Tests (Limited)",
          // "Learning Progress Tracking",
          "Daily AI Usage Limits",
        ],
      ],
    },
    // {
    //   name: "Family",
    //   price: "5,000",
    //   features: [
    //     [
    //       "Everything in StudentLite",
    //       "Higher AI Usage Limits",
    //       "Advanced AI Performance Analytics",
    //       "Detailed Progress & Insights",
    //       "Computer Based Tests (More usage)",
    //       "AI-Powered Revision Summaries",
    //       "Priority AI Responses",
    //     ],
    //   ],
    // },
    {
      name: "BusinessGo",
      price: "7,000",
      features: [
        [
          "Everything in StudentLite",
          "Student Result",
          "1 School",
          "1 Campus",
          "Teachers Attendance Marking",
          "Unlimited No. of Students",
          "E-Classroom",
          "Student/Teacher ID cards",
        ],
      ],
    },
    {
      name: "BusinessPlus",
      price: "11,000",
      features: [
        [
          "Everything in BusinessGo",
          "1 School",
          "Upto 3 campuses",
          "Online Learning Modules",
          "Computer Based Test",
        ],
      ],
    },
    {
      name: "Premium",
      price: "25,000",
      features: [
        [
          "Everything in BusinessPlus",
          "Student attendance",
          "1 School",
          "Upto 10 Campuses",
        ],
      ],
    },
  ];

  const [selected, setSelected] = useState(plans[2]);

  /* --------------------------------------------
     30-DAY PLAN CHANGE RESTRICTION LOGIC
  --------------------------------------------- */

  const MIN_DAYS_BEFORE_CHANGE = 30;

  let canChangePlan = true;
  let daysLeftToChange = 0;

  if (plan?.date_time_added) {
    const startDate = new Date(plan.date_time_added);
    const today = new Date();

    const daysSinceStart = Math.floor(
      (today - startDate) / (1000 * 60 * 60 * 24)
    );

    canChangePlan = daysSinceStart >= MIN_DAYS_BEFORE_CHANGE;
    daysLeftToChange = Math.max(MIN_DAYS_BEFORE_CHANGE - daysSinceStart, 0);
  }

  /* --------------------------------------------
     Handle plan query selection
  --------------------------------------------- */

  useEffect(() => {
    if (!planQueryName) return;

    if (planQueryName.toLowerCase() === "free") {
      navigate("/");
      return;
    }

    setSelected(
      plans.find((p) => p.name.toLowerCase() === planQueryName.toLowerCase()) ||
        plans[1]
    );
  }, [planQueryName]);

  /* --------------------------------------------
     Submit plan
  --------------------------------------------- */

  const submitUserPlan = (planName) => {
    if (!canChangePlan) {
      toast.error(
        `You can change your plan in ${daysLeftToChange} day${
          daysLeftToChange !== 1 ? "s" : ""
        }.`
      );
      return;
    }
    submitRequest({
      url: "/account/plan",
      data: { name: planName || selected?.name },
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        if (response.status === "success") {
          toast.success("Plan set successfully");
          if (response.plan) {
            setPlan(response.plan);
            navigate("/account?tab=billing");
          }
        } else if (response.error) {
          toast.error(response.error);
        }
      },
      onError: (res) => {
        toast.error(res.error || "An error occured");
      },
    });
  };

  const { ref } = useResizeObserver();

  return plan != null ? (
    <section className="relative min-h-screen" ref={ref}>
      <div className="mt-10">
        <p className="text-xl md:text-4xl font-semibold text-center">
          Choose Plan
        </p>
      </div>

      {/* Restriction Warning */}
      {!canChangePlan ? (
        <div className="mx-auto mt-6 max-w-3xl rounded-xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-800">
          You cannot change your subscription yet. Plan changes are available
          after <strong>30 days</strong> from your last subscription.
          <br />
          <span className="font-semibold">
            {daysLeftToChange} day{daysLeftToChange !== 1 && "s"} remaining.
          </span>
        </div>
      ) : (
        <>
          <div className="flex flex-col items-center mt-10 lg:pb-52 w-full justify-center">
            {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full gap-4"> */}
            <div className="md:flex-row flex-col flex w-full justify-center gap-4">
              {plans.map((planProp) => {
                const isCurrentPlan =
                  plan?.name?.toLowerCase() === planProp.name.toLowerCase();

                return (
                  <Plan
                    key={planProp.name}
                    currentPlan={plan}
                    selected={selected}
                    setSelected={setSelected}
                    planProp={planProp}
                  >
                    {!isCurrentPlan && (
                      <Button
                        text={
                          canChangePlan ? "Subscribe Now" : "Plan change locked"
                        }
                        className="w-full mt-2 md:hidden"
                        disabled={!canChangePlan}
                        onClick={() => submitUserPlan(planProp.name)}
                      />
                    )}
                  </Plan>
                );
              })}
            </div>
          </div>

          {/* Desktop Sticky Footer */}
          <div className="border-t border-t-neutral-300 h-40 fixed bottom-0 left-0 w-full bg-white hidden md:flex gap-5 p-4 justify-center">
            <div>
              <p className="font-semibold text-xl">{selected?.name}</p>
              <p className="font-semibold text-4xl mt-3">
                NGN {selected?.price}
              </p>
              <p>Billed monthly</p>
            </div>

            <div className="text-center">
              <Button
                text={
                  canChangePlan
                    ? "Subscribe Now"
                    : `Available in ${daysLeftToChange} day${
                        daysLeftToChange !== 1 ? "s" : ""
                      }`
                }
                className="w-full"
                disabled={!canChangePlan}
                onClick={submitUserPlan}
              />

              <div className="w-lg text-left">
                <p className="text-xs p-2 rounded-xl border border-blue-500 mt-5">
                  By subscribing, you agree to our{" "}
                  <a className="font-semibold" target="_blank" rel="noreferrer">
                    Purchaser Terms of Service.
                  </a>
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  ) : (
    <CircularLoading />
  );
}

export default Upgrade;
