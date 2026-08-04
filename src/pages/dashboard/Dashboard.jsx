import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const navigate = useNavigate();

  const { user } = useAuth();

  if (!user) {
    return null;
  }

  if (!user.member) {
    return (
      <div className="mx-auto mt-20 max-w-xl rounded-xl border bg-white p-8 shadow">
        <h2 className="text-2xl font-bold">Welcome, {user.name}</h2>

        <p className="mt-4 text-gray-600">
          Your account has been created successfully.
        </p>

        <p className="mt-2 text-gray-600">
          You don't have an active gym membership yet.
        </p>

        <button
          onClick={() => {
            localStorage.removeItem("selectedPlan");
            navigate("/");
          }}
          className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          View Membership Plans
        </button>
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Welcome back, {user.name}</h1>

      <p className="mt-4">Membership Status: {user.member.membershipStatus}</p>

      <p>Current Plan: {user.member.plan.name}</p>
    </div>
  );
}
