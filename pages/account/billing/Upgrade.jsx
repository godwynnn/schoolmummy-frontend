import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import Plan from "../../../components/Plan";
import PrimeBadge from "../../../components/PrimeBadge";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import { submitRequest } from "../../../utils/submitRequest";

function Upgrade() {
  document.title = "Choose Plan - SchoolMummy";

  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { plan, setPlan } = usePlanContext();
  const { ref } = useResizeObserver();

  /* --------------------------------------------
     PLAN DEFINITIONS
  --------------------------------------------- */

  const plans = [
    {
      name: "StudentLite",
      price: "5,000",
      tier: 1,
      features: [
        [
          "AI-Generated Practice Questions",
          "AI Answer Explanations",
          "AI Performance summary",
          "Smart Study Recommendations",
          "Daily AI Usage Limits",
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
          "Student Report",
          "Per School",
          "Per Campus",
          "Unlimited No. of Students",
          "E-Classroom",
          "Student/Teacher ID cards",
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
          "Teachers Attendance Marking",
          "Online Learning Modules",
          "Per school",
          "Per campus",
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
          "Computer Based Test",
          "Student attendance",
          "Per school",
          "Per Campus",
        ],
      ],
    },
    {
      name: "Prime",
      Icon:  <PrimeBadge />,
      price: "100,000",
      tier: 5,
      features: [
        [
          "Everything in premium",
          "Parent access management",
          "More search visibility",
          "Exclusive access to competitions",
          "Exclusive access to new features",
          "Per school",
          "Per Campus",
        ],
      ],
    },
  ];

  /* --------------------------------------------
     CURRENT PLAN & TIME LOGIC
  --------------------------------------------- */

  const isFreePlan = !plan?.name || plan.name.toLowerCase() === "free";

  const currentTier =
    plans.find((p) => p.name === plan?.name)?.tier ?? 0;

  const MIN_DAYS = 30;
  let canDowngrade = false;
  let daysLeft = 0;

  if (plan?.date_time_added) {
    const start = new Date(plan.date_time_added);
    const today = new Date();
    const daysElapsed = Math.floor(
      (today - start) / (1000 * 60 * 60 * 24)
    );

    canDowngrade = daysElapsed >= MIN_DAYS;
    daysLeft = Math.max(MIN_DAYS - daysElapsed, 0);
  }

  /* --------------------------------------------
     AVAILABLE PLANS
  --------------------------------------------- */

  // Show all plans so downgrade options are visible
  const availablePlans = plans;

  const [selected, setSelected] = useState(null);

  /* --------------------------------------------
     ACTION TYPE
  --------------------------------------------- */

  const actionType = useMemo(() => {
    if (!selected) return null;
    if (selected.tier > currentTier) return "upgrade";
    if (
      selected.tier < currentTier &&
      canDowngrade &&
      !isFreePlan
    )
      return "downgrade";
    return null;
  }, [selected, currentTier, canDowngrade, isFreePlan]);

  /* --------------------------------------------
     SUBMIT PLAN
  --------------------------------------------- */

  const submitUserPlan = () => {
    if (!selected) return;

    if (selected.tier < currentTier && !canDowngrade) {
      toast.error(
        `You can downgrade in ${daysLeft} day${
          daysLeft !== 1 ? "s" : ""
        }.`
      );
      return;
    }

    submitRequest({
      url: "/account/plan",
      method: "POST",
      data: { name: selected.name },
      setIsLoading,
      onSuccess: (res) => {
        if (res.status === "success") {
          toast.success(
            actionType === "downgrade"
              ? "Plan downgraded successfully"
              : "Plan upgraded successfully"
          );
          setPlan(res.plan);
          navigate("/account?tab=billing");
        } else {
          toast.error(res.error);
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

  if (!plan) return <CircularLoading />;

  return (
    <section className="relative min-h-screen" ref={ref}>
      <div className="mt-10 text-center">
        <p className="text-xl md:text-4xl font-semibold">
          Manage Subscription
        </p>
      </div>

      {/* Notice for paid users only */}
      {!isFreePlan && (
        <div className="mx-auto mt-6 max-w-3xl rounded-xl border border-blue-300 bg-blue-50 p-4 text-sm text-blue-800">
          <strong>Important:</strong> Downgrades are available after <strong>30 days</strong> from
          your last subscription.
        </div>
      )}

      {/* Downgrade lock notice */}
      {!canDowngrade && !isFreePlan && (
        <div className="mx-auto mt-4 max-w-3xl rounded-xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-800">
          Downgrades are temporarily locked.
          <br />
          <strong>
            {daysLeft} day{daysLeft !== 1 && "s"} remaining.
          </strong>
        </div>
      )}

      <div className="mt-10 flex justify-center pb-54">
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 ">
          {availablePlans.map((planProp) => {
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

      {/* Desktop Sticky Footer */}
      {selected && actionType && (
        <div className="fixed bottom-0 left-0 w-full border-t bg-white hidden md:flex justify-center gap-6 p-4">
          <div>
            <p className="font-semibold text-xl">{selected.name}</p>
            <p className="mt-3 text-4xl font-semibold">
              NGN {selected.price}
            </p>
            <p>Billed monthly</p>
          </div>

          <Button
            text={
              actionType === "downgrade"
                ? "Downgrade Plan"
                : "Upgrade Plan"
            }
            onClick={submitUserPlan}
          />
        </div>
      )}
    </section>
  );
}

export default Upgrade;
