const plans = [
  {
    name: "Starter",
    price: "€89",
    description:
      "For growing startups that are starting to track and grow their task manage",
    cta: "Start for free",
    ctaStyle: "border border-gray-300 text-gray-900",
    features: [
      "Real-time collaboration",
      "Unlimited projects & tasks",
      "Advanced task automation",
      "Team roles & permission control",
      "AI-Powered task assistant",
    ],
    bestFor: "Best for personal use, students",
  },
  {
    name: "Growth",
    price: "€199",
    description:
      "For growing startups that are starting to track and grow their task manage",
    cta: "Choose growth",
    ctaStyle: "bg-gray-900 text-white",
    features: [
      "Gantt charts & timeline view",
      "Time tracking & productivity reports",
      "Kanban, calendar & list views",
      "File sharing & cloud storage",
      "Integrations with popular tools",
    ],
    bestFor: "Best for freelancers, small businesses",
  },
  {
    name: "Enterprise",
    price: "€999",
    description:
      "For growing startups that are starting to track and grow their task manage",
    cta: "Contact sale",
    ctaStyle: "border border-gray-300 text-gray-900",
    features: [
      "Custom branding & label options",
      "Dedicated account manager",
      "Unlimited team members",
      "Two factor authentication (2FA)",
      "(SLA) Based priority support",
    ],
    bestFor: "Best for large teams, agencies",
  },
];

const currencies = ["USD", "EUR", "GBP"];

const Pricing = () => {
  return (
    <div className="bg-gray-50 py-16 px-6">

      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto">
        <p className="font-semibold text-gray-800">Innovation that scales</p>
        <h1 className="text-3xl sm:text-5xl font-bold mt-2">
          Transparent plans. Trusted value.
        </h1>
      </div>

      {/* Controls row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-6xl mx-auto mt-10 bg-white border border-gray-200 rounded-full px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-indigo-600 rounded-full p-1">
            <span className="px-4 py-1.5 rounded-full text-sm font-medium text-gray-700">
              Pay monthly
            </span>
            <span className="px-4 py-1.5 rounded-full text-sm font-semibold text-white bg-indigo-600">
              Pay yearly
            </span>
          </div>
          <span className="text-sm text-gray-500 whitespace-nowrap">
            Save up to 15% off
          </span>
        </div>

        <div className="flex items-center gap-4">
          {currencies.map((c) => (
            <label key={c} className="flex items-center gap-1.5 text-sm text-gray-700">
              <span
                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  c === "GBP" ? "border-indigo-600" : "border-gray-300"
                }`}
              >
                {c === "GBP" && (
                  <span className="w-2 h-2 rounded-full bg-indigo-600" />
                )}
              </span>
              {c}
            </label>
          ))}
        </div>
      </div>

      {/* Pricing cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="bg-white rounded-2xl p-6 flex flex-col shadow-sm"
          >
            <h2 className="text-lg font-semibold text-gray-900">{plan.name}</h2>

            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
              <span className="text-gray-500">per month</span>
            </div>

            <p className="text-gray-500 mt-3 text-sm leading-relaxed">
              {plan.description}
            </p>

            <button
              className={`mt-6 w-full py-3 rounded-full font-semibold text-sm ${plan.ctaStyle}`}
            >
              {plan.cta}
            </button>

            <ul className="mt-6 space-y-3 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-gray-500 mt-0.5">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-100 mt-6 pt-4 text-center">
              <p className="font-semibold text-gray-900 text-sm">{plan.bestFor}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;