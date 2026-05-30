import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import ReportPothole from "../pages/ReportPothole";
import AuthorityDashboard from "../pages/AuthorityDashboard";

import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRoutes() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* User Route */}
        <Route
          path="/report"
          element={
            <ProtectedRoute allowedRole="user">
              <ReportPothole />
            </ProtectedRoute>
          }
        />

        {/* Authority Route */}
        <Route
          path="/authority"
          element={
            <ProtectedRoute allowedRole="authority">
              <AuthorityDashboard />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}