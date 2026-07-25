import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/login/Login";
import Users from "../pages/users/Users";
import Plans from "../pages/plans/Plans";
import Home from "../pages/home/Home";
import Dashboard from "../pages/dashboard/Dashboard";
import ProtectedRoute from "./ProductedRoute";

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
    </Routes>
  );
}

export default AppRoutes;
