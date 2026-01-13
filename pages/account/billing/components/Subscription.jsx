import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { usePlanContext } from "../../../../contexts/PlanContext";
import { submitRequest } from "../../../../utils/submitRequest";

export default function Subscription() {
  const { plan, setPlan } = usePlanContext();
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  if (!plan) return null;
  const subscriptionStartDate = new Date(plan.date_time_added);
  const today = new Date();

  // Difference in days
  const daysSinceStart = Math.floor(
    (today - subscriptionStartDate) / (1000 * 60 * 60 * 24)
  );

  const MIN_DAYS_BEFORE_CANCEL = 30;
  const daysLeftToCancel = Math.max(MIN_DAYS_BEFORE_CANCEL - daysSinceStart, 0);

  const canUnsubscribe = daysSinceStart >= MIN_DAYS_BEFORE_CANCEL;
  const unSubscribe = () => {
    submitRequest({
      url: "/account/plan",
      data: { name: "free" },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          toast("Unsuscribed successfully");
          if (response.plan) {
            setPlan(() => response.plan);
          }
        } else if (response.error) {
          toast.error(response.error || "An error occured");
        }
      },
      onError: (response) => {
        toast.error(response.error || "An error occured");
      },
    });
  };
  const isActive = plan.is_active && !plan.is_expired;
  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(plan.price || 0);

  const renewalDate = new Date(plan.date_time_added).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "short", year: "numeric" }
  );

  return (
    <div className="mx-auto flex flex-col gap-8 mt-5">
      {/* Breadcrumbs & Heading */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black tracking-tight text-[#111817] sm:text-4xl">
            Subscription & Billing
          </h1>
          <p className="text-base text-slate-500">
            Manage your plan and billing details.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main Column */}
        <div className="flex flex-col gap-8 lg:col-span-2">
          {/* Current Plan */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#111817]">
                Current Plan
              </h3>

              {isActive && (
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  Active
                </span>
              )}
            </div>

            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div>
                <h4 className="text-2xl font-bold text-[#111817] ">
                  {plan.name}
                </h4>

                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-[#111817] ">
                    {formattedPrice}
                  </span>
                  <span className="text-slate-500 ">
                    / month
                  </span>
                </div>

                {plan.name.toLowerCase() != "free" && (
                  <p className="mt-2 text-sm text-slate-500">
                    Renews automatically on the{" "}
                    <span className="font-medium text-[#111817] ">
                      2nd of every month
                    </span>
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Cancel Subscription */}
          {isActive && plan.name != "free" && (
            <section className="rounded-xl border border-red-100 bg-red-50/50 p-6 ">
              <h3 className="text-base font-bold text-red-700 ">
                Cancel Subscription
              </h3>

              <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-red-600/80 ">
                  {canUnsubscribe ? (
                    <>
                      Canceling your subscription will downgrade you at the end
                      of your billing cycle.
                    </>
                  ) : (
                    <>
                      You cannot unsubscribe yet. Subscription cancellation is
                      only available after <strong>30 days</strong>.
                      <br />
                      <span className="font-semibold">
                        {daysLeftToCancel} day{daysLeftToCancel !== 1 && "s"}{" "}
                        remaining.
                      </span>
                    </>
                  )}
                </p>

                {canUnsubscribe && (
                  <button
                    onClick={unSubscribe}
                    className="cursor-pointer rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Unsubscribe
                  </button>
                )}
              </div>
            </section>
          )}
        </div>

        {/* Right Column – Upgrade */}
        {plan?.name.toLowerCase() != "businessplus" && (
          <div className="flex flex-col gap-6">
            <div className="sticky top-6 rounded-xl bg-[#112220] p-6 text-white shadow-xl ">
              <h3 className="mb-2 text-xl font-bold">Upgrade your plan</h3>
              <p className="mb-6 text-sm text-slate-300">
                Unlock higher AI usage limits, more academic resources, and
                priority support.
              </p>

              <button
                onClick={() => navigate("choose-plan")}
                className="w-full rounded-lg cursor-pointer py-3 text-sm font-bold text-white transition hover:bg-[#0ebcb0]"
              >
                Upgrade Plan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
