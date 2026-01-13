import { useState } from "react";
import useResizeObserver from "use-resize-observer";

import Button from "../components/Button";
import Plan from "../components/Plan";

import { useLoadingContext } from "../contexts/LoadingContext";

import { POST } from "../utils/request";
import toastMessage from "../utils/toast";

function Upgrade({ requiredPlan, activePlan }) {
  const { setIsLoading } = useLoadingContext();

  const plans = [
    {
      name: "businessgo",
      price: "6,000",
      features: [
        [
          "Upload reports",
          "1 School only",
          "Unlimited Campuses",
          "Student Report System",
          "Unlimited No. of Students",
          "E-Classroom",
          "Student/Teacher ID cards",
        ],
      ],
    },
    {
      name: "businessplus",
      price: "9,000",
      features: [
        [
          "Everything in Basic plan",
          "Unlimited No. of Schools",
          "Attendance Marking",
          "Computer Based Test",
        ],
      ],
    },
  ];

  const defaultPlan =
    plans.find(
      (p) => p.name.toLowerCase() === requiredPlan?.toLowerCase()
    ) || plans[1];

  const [selected, setSelected] = useState(defaultPlan);

  const submitUserPlan = (planName) => {
    setIsLoading(true);

    POST({
      url: "/account/plan",
      body: { name: planName || selected.name },
    })
      .then((response) => {
        if (response.status === "success") {
          toastMessage("success", "Plan upgraded successfully");

          if (response.plan) {
            setPlan(response.plan);
          }
        } else {
          toastMessage("error", response.error || "Unable to upgrade plan");
        }
      })
      .catch(() => {
        toastMessage("error", "Something went wrong");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const { ref, width } = useResizeObserver();

  return (
    <section ref={ref} className="relative min-h-screen">
      <div className="mt-10">
        <p className="md:text-4xl text-xl font-semibold text-center">
          Upgrade Your Plan
        </p>
      </div>

      <div className="flex flex-col items-center mt-10 lg:pb-56">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plans.map((planProp) => {
            const isCurrentPlan =
              activePlan?.name?.toLowerCase() === planProp.name.toLowerCase();

            return (
              <Plan
                key={planProp.name}
                planProp={planProp}
                selected={selected}
                setSelected={setSelected}
              >
                {!isCurrentPlan && (
                  <Button
                    text="Subscribe Now"
                    className="w-full mt-2 lg:hidden"
                    onClick={() => submitUserPlan(planProp.name)}
                  />
                )}
              </Plan>
            );
          })}
        </div>
      </div>

      {/* Desktop sticky footer */}
      <div
        className="fixed bottom-0 hidden md:flex w-full bg-white border-t border-neutral-300 p-4 justify-center gap-6"
        style={{ width }}
      >
        <div>
          <p className="font-semibold text-xl">{selected.name}</p>
          <p className="font-semibold text-4xl mt-2">
            NGN {selected.price}
          </p>
          <p>Billed monthly</p>
        </div>

        <div className="text-center">
          <Button
            text="Subscribe Now"
            className="w-full"
            onClick={() => submitUserPlan()}
          />
        </div>
      </div>
    </section>
  );
}

export default Upgrade;
