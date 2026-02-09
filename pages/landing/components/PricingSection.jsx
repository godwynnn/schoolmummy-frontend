import { Check } from "lucide-react";
import Button from "../../../components/Button";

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
    price: "3,000",
    tier: 1,
    features: [
      [
        "AI-Generated Practice Questions",
        "AI Answer Explanations",
        "AI Performance summary",
        "Smart Study tools",
        "Daily AI Usage Limits",
      ],
    ],
  },
  {
    name: "BusinessGo",
    price: "11,000",
    tier: 2,
    features: [
      [
        "Everything in StudentLite",
        "Student Report",
        "Per School/campus/campus",
        "Unlimited No. of Students",
        "E-Classroom",
        "Student/Teacher ID cards",
      ],
    ],
  },
  {
    name: "BusinessPlus",
    price: "17,000",
    tier: 3,
    features: [
      [
        "Everything in BusinessGo",
        "Teachers Attendance Marking",
        "Online Learning Modules",
        "Per school/campus",
      ],
    ],
  },
  {
    name: "Premium",
    price: "33,000",
    tier: 4,
    features: [
      [
        "Everything in BusinessPlus",
        "Computer Based Test",
        "Students attendance marking",
        "Access control",
        "Per school/campus",
      ],
    ],
  },
];

export default function PricingSection() {
  return (
    <section
      className="py-20 bg-background-light :bg-background-dark"
      id="pricing"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 :text-white mb-4">
            Transparent Pricing
          </h2>
          <p className="text-lg text-slate-600 :text-slate-400">
            Choose the plan that fits your institution's size.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, idx) => {
            const isPopular = plan.tier === 3;
            return (
              <div
                key={idx}
                className={`flex flex-col p-8 rounded-2xl border ${
                  isPopular
                    ? "border-2 border-primary shadow-xl shadow-primary/10 scale-105 z-10"
                    : "border-slate-200 :border-slate-800"
                } bg-white :bg-slate-900`}
              >
                {isPopular && (
                  <div className="absolute top-0 bg-sky-100 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-bold text-slate-900 :text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-slate-500 :text-slate-400 text-sm mb-6">
                  {plan.tier === 1
                    ? "For small schools getting started."
                    : plan.tier === 2
                      ? "For growing institutions."
                      : "For large organizations."}
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-black text-slate-900 :text-white">
                    {plan.price}
                  </span>
                  <span className="text-slate-500 text-sm">/month</span>
                </div>
                <Button
                  fullWidth
                  to={`/account/upgrade?plan=${plan.name}`}
                  variant={isPopular ? "filled" : "outline"}
                  text={plan.tier === 0 ? "Start Free" : "Get Started"}
                />

                <ul className="flex flex-col gap-3 text-sm text-slate-600 :text-slate-300 mt-10">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check size={16} className="text-primary" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
