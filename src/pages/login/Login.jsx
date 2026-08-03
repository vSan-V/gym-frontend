import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";

import { useAuth } from "../../context/AuthContext";

import AuthLayout from "../../components/layout/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import AuthButton from "../../components/auth/AuthButton";

export default function LoginPage() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const planId = searchParams.get("planId");

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      if (planId) {
        localStorage.setItem("selectedPlan", planId);
      }

      await login(formData);

      const selectedPlan = localStorage.getItem("selectedPlan");

      if (selectedPlan) {
        navigate("/checkout");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthCard>
        <AuthHeader
          title="Welcome Back"
          subtitle="Login to continue your fitness journey."
        />

        {error && <p className="mb-4 text-center text-red-500">{error}</p>}

        <form onSubmit={handleSubmit}>
          <AuthInput
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          <PasswordInput
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />

          <AuthButton loading={loading}>Login</AuthButton>
        </form>

        <p className="mt-6 text-center text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-blue-600">
            Sign Up
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}
