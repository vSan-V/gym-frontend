import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { signup } from "../../services/authService";

import AuthLayout from "../../components/layout/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import AuthButton from "../../components/auth/AuthButton";

export default function SignupPage() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const planId = searchParams.get("planId");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await signup({
        ...formData,
        age: Number(formData.age),
      });

      // Save the selected plan only if the user came from the Plans page
      if (planId) {
        localStorage.setItem("selectedPlan", planId);
      }

      navigate("/verify-email-pending", {
        state: {
          email: formData.email,
        },
      });
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthCard>
        <AuthHeader
          title="Create Account"
          subtitle="Create your HEALFIT account to get started."
        />

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-center text-red-600">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <AuthInput
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <AuthInput
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <PasswordInput
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <AuthInput
            label="Age"
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age"
            required
          />

          <AuthInput
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />

          <AuthButton loading={loading}>Create Account</AuthButton>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to={planId ? `/login?planId=${planId}` : "/login"}
            className="font-semibold text-blue-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}
