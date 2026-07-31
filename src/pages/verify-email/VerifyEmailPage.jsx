import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { verifyEmail } from "../../services/authService";

import AuthLayout from "../../components/layout/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthButton from "../../components/auth/AuthButton";

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verify = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setMessage("Invalid verification link.");
        setLoading(false);
        return;
      }

      try {
        const response = await verifyEmail(token);

        setSuccess(true);

        // If your service returns response.data
        setMessage(response.data?.message || "Email verified successfully.");
      } catch (error) {
        setSuccess(false);

        setMessage(error.response?.data?.message || "Verification failed.");
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, [searchParams]);

  return (
    <AuthLayout>
      <AuthCard>
        {loading ? (
          <AuthHeader
            title="Verifying..."
            subtitle="Please wait while we verify your email."
          />
        ) : success ? (
          <>
            <AuthHeader title="Email Verified" subtitle={message} />

            <AuthButton
              type="button"
              loading={false}
              onClick={() => navigate("/login")}
            >
              Go to Login
            </AuthButton>
          </>
        ) : (
          <>
            <AuthHeader title="Verification Failed" subtitle={message} />
            <AuthButton
              type="button"
              loading={false}
              onClick={() => navigate("/login")}
            >
              Back to Login
            </AuthButton>
          </>
        )}
      </AuthCard>
    </AuthLayout>
  );
}
