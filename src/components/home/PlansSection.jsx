import { useEffect, useState } from "react";
import { getPlans } from "../../services/planService";
import PlanCard from "./PlanCard";
import { useNavigate } from "react-router-dom";

function PlansSection() {
  const [plans, setPlans] = useState([]);

  const navigate = useNavigate();

  function handlePlanSelect(plan) {
    navigate(`/signup?planId=${plan.id}`);
  }

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const data = await getPlans();
        setPlans(data);
      } catch (error) {
        console.error("Failed to fetch plans:", error);
      }
    };

    fetchPlans();
  }, []);

  return (
    <section className="px-6 py-16 bg-white">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-900">Membership Plans</h2>

        <p className="mt-4 text-gray-600">
          Choose the membership plan that best fits your fitness journey.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} onSelect={handlePlanSelect} />
        ))}
      </div>
    </section>
  );
}

export default PlansSection;
