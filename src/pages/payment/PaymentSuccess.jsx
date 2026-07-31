import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function PaymentSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    // Plan purchase is complete
    localStorage.removeItem("selectedPlan");

    const timer = setTimeout(() => {
      navigate("/dashboard", { replace: true });
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="rounded-xl bg-white p-10 text-center shadow-lg">
        <div className="mb-4 text-6xl">🎉</div>

        <h1 className="text-3xl font-bold text-green-600">
          Payment Successful
        </h1>

        <p className="mt-3 text-gray-600">
          Your membership has been activated successfully.
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Redirecting to your dashboard...
        </p>
      </div>
    </div>
  );
}
