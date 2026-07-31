import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { createCheckout } from "../../services/checkoutService";

export default function Checkout() {
  const navigate = useNavigate();

  useEffect(() => {
    async function startCheckout() {
      const planId = localStorage.getItem("selectedPlan");

      if (!planId) {
        navigate("/login");
        return;
      }

      try {
        const response = await createCheckout(planId);

        window.location.href = response.checkoutUrl;
      } catch (err) {
        console.error(err);
        navigate("/login");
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
