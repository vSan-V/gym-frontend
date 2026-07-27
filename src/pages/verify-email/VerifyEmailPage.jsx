import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { verifyEmail } from "../../services/authService";

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  const [message, setMessage] = useState("Verifying...");

  useEffect(() => {
    const verify = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setMessage("Invalid verification link");
        return;
      }

      try {
        const response = await verifyEmail(token);

        setMessage(response.message);

        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } catch (error) {
        setMessage(error.response?.data?.message || "Verification failed");
      }
    };

    verify();
  }, []);

  return (
    <div>
      <h2>{message}</h2>
    </div>
  );
}
