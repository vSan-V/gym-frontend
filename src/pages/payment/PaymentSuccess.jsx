import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

export default function PaymentSuccess() {
  const navigate = useNavigate();

  const { loadUser } = useAuth();

  useEffect(() => {
    let timer;

    async function waitForMembership() {
      const profile = await loadUser();

      if (profile.member?.membershipStatus === "ACTIVE") {
        localStorage.removeItem("selectedPlan");

        navigate("/dashboard", {
          replace: true,
        });

        return;
      }

      timer = setTimeout(waitForMembership, 2000);
    }

    waitForMembership();

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-green-600">
          Payment Successful
        </h1>

        <p className="mt-4 text-gray-600">Activating your membership...</p>
      </div>
    </div>
  );
}
