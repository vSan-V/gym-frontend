import { useLocation } from "react-router-dom";

export default function VerifyEmailPendingPage() {
  const { state } = useLocation();

  return (
    <div>
      <h2>Verify Your Email</h2>

      <p>We've sent a verification email to</p>

      <h3>{state?.email}</h3>

      <p>Please check your inbox and click the verification link.</p>
    </div>
  );
}
