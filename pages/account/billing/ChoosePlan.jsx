import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";

import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import Plan from "../../../components/Plan";

import { useLoadingContext } from "../../../contexts/LoadingContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function ChoosePlan() {
  document.title = "Choose Your Plan - SchoolMummy";

  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { plan, setPlan } = usePlanContext();
  const { ref } = useResizeObserver();
  const { setUser, user } = useUserContext();
  /* --------------------------------------------
     PLAN DEFINITIONS
  --------------------------------------------- */

  useEffect(() => {
    if (!user) return;
    if (user.has_selected_plan && plan) navigate("/");
  }, [user]);

  const plans = [
    {
      name: "Free",
      price: "0",
      tier: 0,
      features: [
        [
          "Limited AI-Generated Practice Questions",
          "Basic AI Answer Explanations",
          "Limited AI Usage",
          "Maximum of 50 Students",
        ],
      ],
    },
    {
      name: "StudentLite",
      price: "5,000",
      tier: 1,
      features: [
        [
          "AI-Generated Practice Questions",
          "AI Answer Explanations",
          "AI Performance Summary",
          "Smart Study Recommendations",
          "Daily AI Usage Limits",
          "Up to 200 Students",
        ],
      ],
    },
    {
      name: "BusinessGo",
      price: "7,000",
      tier: 2,
      features: [
        [
          "Everything in StudentLite",
          "Student Reports",
          "Unlimited Students",
          "Per School",
          "Per Campus",
          "E-Classroom",
          "Student & Teacher ID Cards",
        ],
      ],
    },
    {
      name: "BusinessPlus",
      price: "15,000",
      tier: 3,
      features: [
        [
          "Everything in BusinessGo",
          "Teacher Attendance Management",
          "Online Learning Modules",
          "Per School",
          "Per Campus",
        ],
      ],
    },
    {
      name: "Premium",
      price: "25,000",
      tier: 4,
      features: [
        [
          "Everything in BusinessPlus",
          "Computer Based Tests (CBT)",
          "Student Attendance",
          "Per School",
          "Per Campus",
        ],
      ],
    },
  ];

  /* --------------------------------------------
     CURRENT PLAN LOGIC
  --------------------------------------------- */
  /* --------------------------------------------
     SELECTION STATE
  --------------------------------------------- */

  const [selected, setSelected] = useState(null);

  /* --------------------------------------------
     SUBMIT PLAN
  --------------------------------------------- */

  const submitUserPlan = () => {
    if (!selected) return;

    submitRequest({
      url: "/account/plan",
      method: "POST",
      data: { name: selected.name },
      setIsLoading,
      onSuccess: (res) => {
        if (res.status === "success") {
          setPlan(res.plan);
          setUser((prev) => ({ ...prev, has_selected_plan: true }));

          toast.success(
            selected.name === "Free"
              ? "You are now on the Free plan"
              : "Plan activated successfully",
          );

          navigate("/");
        } else {
          toast.error(res.error || "Unable to activate plan");
        }
      },
      onError: (err) => {
        toast.error(err?.error || "An error occurred");
      },
    });
  };

  /* --------------------------------------------
     RENDER
  --------------------------------------------- */

  if (plan == null) return <CircularLoading />;

  return (
    <section className="relative min-h-screen pb-40" ref={ref}>
      {/* Header */}
      <div className="mt-12 text-center px-4">
        <p className="text-2xl md:text-4xl font-semibold">Choose Your Plan</p>
        <p className="mt-3 text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
          All plans are billed monthly with no long-term commitments.
        </p>
      </div>

      {/* Plans */}
      <div className="mt-12 flex justify-center">
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4">
          {plans.map((planProp) => {
            const isCurrentPlan = planProp.name === plan?.name;

            return (
              <Plan
                key={planProp.name}
                currentPlan={plan}
                selected={selected}
                setSelected={setSelected}
                planProp={planProp}
              >
                {isCurrentPlan && (
                  <div className="mb-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Current Plan
                  </div>
                )}
              </Plan>
            );
          })}
        </div>
      </div>

      {/* Sticky Footer (Desktop) */}
      {selected && (
        <div className="fixed bottom-0 left-0 w-full border-t-2 border-gray-700 bg-white flex-col flex md:flex-row justify-center items-center gap-8 p-4">
          <div className="flex-col flex items-center md:items-start">
            <p className="font-semibold text-lg">{selected.name}</p>
            <p className="mt-1 text-3xl font-semibold">
              {selected.price === "0" ? "Free" : `NGN ${selected.price}`}
            </p>
            {selected.name?.toLowerCase() != "free" && (
              <p className="text-sm text-gray-600">Billed monthly</p>
            )}
          </div>

          <Button
            text={selected.name === "Free" ? "Continue" : "Start Free Trial"}
            onClick={submitUserPlan}
          />
        </div>
      )}
    </section>
  );
}
