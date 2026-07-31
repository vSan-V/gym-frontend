import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PlanCard from "../../components/home/PlanCard";
import { getPlans } from "../../services/planService";

function Plans() {
  const navigate = useNavigate();

  const [plans, setPlans] = useState([]);

  useEffect(() => {
    loadPlans();
  }, []);

  async function loadPlans() {
    const data = await getPlans();
    setPlans(data);
  }

  function handlePlanSelect(plan) {
    navigate(`/signup?planCode=${plan.providerPlanId}`);
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 p-10 md:grid-cols-3">
      {plans.map((plan) => (
        <PlanCard key={plan.id} plan={plan} onSelect={handlePlanSelect} />
      ))}
    </div>
  );
}

export default Plans;
