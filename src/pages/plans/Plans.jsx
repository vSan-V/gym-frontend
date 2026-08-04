import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PlanCard from "../../components/home/PlanCard";
import { getPlans } from "../../services/planService";
import { useAuth } from "../../context/AuthContext";

function Plans() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [plans, setPlans] = useState([]);

  useEffect(() => {
    loadPlans();
  }, []);

  async function loadPlans() {
    const data = await getPlans();
    setPlans(data);
  }

  function handlePlanSelect(plan) {
    localStorage.setItem("selectedPlan", plan.id);

    if (isAuthenticated) {
      navigate("/checkout");
    } else {
      navigate(`/signup?planId=${plan.id}`);
    }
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
