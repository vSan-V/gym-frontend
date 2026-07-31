import { Link, useLocation } from "react-router-dom";

import AuthLayout from "../../components/layout/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthHeader from "../../components/auth/AuthHeader";

export default function VerifyEmailPendingPage() {
  const { state } = useLocation();

  return (
    <AuthLayout>
      <AuthCard>
        <AuthHeader
          title="Check your inbox"
          subtitle="We've sent you a verification email."
        />

        <p className="text-center text-gray-600">Verification email sent to</p>

        <p className="mt-2 text-center font-semibold">{state?.email}</p>

        <p className="mt-6 text-center text-gray-500">
          Please click the verification link in your email.
        </p>

        <Link to="/login" className="mt-8 block text-center text-blue-600">
          Back to Login
        </Link>
      </AuthCard>
    </AuthLayout>
  );
}
