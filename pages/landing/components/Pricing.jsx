// Pricing.jsx
import PlanCard from "./PlanCard";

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
];

export default function Pricing() {
  return (
    <section className="py-20 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">
          Pricing Plans
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan) => (
            <PlanCard key={plan.tier} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
