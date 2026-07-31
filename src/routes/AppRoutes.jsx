import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/login/Login";
import Users from "../pages/users/Users";
import Plans from "../pages/plans/Plans";
import Home from "../pages/home/Home";
import Dashboard from "../pages/dashboard/Dashboard";
import ProtectedRoute from "./ProductedRoute";
import SignupPage from "../pages/signup/SignupPage";
import VerifyEmailPendingPage from "../pages/verify-email/VerifyEmailPendingPage";
import VerifyEmailPage from "../pages/verify-email/VerifyEmailPage";
import Checkout from "../pages/checkout/Checkout";
import PaymentSuccess from "../pages/payment/PaymentSuccess";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* <Route path="/" element={<Navigate to="/login" replace />} /> */}

      <Route path="/login" element={<Login />} />

      <Route path="/users" element={<Users />} />

      <Route path="/plans" element={<Plans />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route path="/signup" element={<SignupPage />} />

      <Route
        path="/verify-email-pending"
        element={<VerifyEmailPendingPage />}
      />

      <Route path="/verify-email" element={<VerifyEmailPage />} />

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      <Route
        path="/payment/success"
        element={
          <ProtectedRoute>
            <PaymentSuccess />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
