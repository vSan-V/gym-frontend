function PlanCard({ plan, onSelect }) {
  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <h3 className="text-center text-2xl font-bold text-gray-900">
        {plan.name}
      </h3>

      <p className="mt-3 text-center text-gray-600">{plan.description}</p>

      <div className="my-6 h-px bg-gray-200"></div>

      <ul className="space-y-3 text-gray-700">
        <li>✔ Access to Gym</li>
        <li>✔ Certified Trainers</li>
        <li>✔ Modern Equipment</li>
      </ul>

      <button
        onClick={() => onSelect(plan)}
        className="mt-8 rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        Join Now
      </button>
    </div>
  );
}

export default PlanCard;
