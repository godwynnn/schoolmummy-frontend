// PlanCard.jsx

export default function PlanCard({ plan }) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
        {plan.name}
      </h3>
      <p className="text-3xl font-extrabold text-primary">₦{plan.price}</p>
      <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400 flex-1">
        {plan.features[0].map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <button className="mt-4 bg-primary hover:bg-primary/90 text-slate-900 font-bold py-2 px-4 rounded-lg transition-all">
        Choose Plan
      </button>
    </div>
  );
}
