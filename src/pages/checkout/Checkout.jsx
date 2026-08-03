import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { createCheckout } from "../../services/checkoutService";

export default function Checkout() {
  const navigate = useNavigate();

  useEffect(() => {
    async function startCheckout() {
      const planId = localStorage.getItem("selectedPlan");

      if (!planId) {
        navigate("/dashboard");
        return;
      }

      try {
        const response = await createCheckout(planId);

        window.location.href = response.checkoutUrl;
      } catch (err) {
        console.error(err);

        alert(err.response?.data?.message || "Unable to start checkout.");

        navigate("/dashboard");
      }
    }

    startCheckout();
  }, [navigate]);

  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-lg">Redirecting to secure checkout...</p>
    </div>
  );
}
