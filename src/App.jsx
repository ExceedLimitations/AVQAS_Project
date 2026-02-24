import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { UserLayout } from "@/components/layout/UserLayout";
import Dashboard from "@/pages/admin/Dashboard";
import Records from "@/pages/admin/Records";
import Users from "@/pages/admin/Users";
import Monitoring from "@/pages/admin/Monitoring";
import DeviceFleet from "@/pages/admin/DeviceFleet";
import ModelRegistry from "@/pages/admin/ModelRegistry";
import SystemSettings from "@/pages/admin/SystemSettings";

import UserDashboard from "@/pages/user/Dashboard";
import Sensors from "@/pages/user/Sensors";
import Reports from "@/pages/user/Reports";
import Settings from "@/pages/user/Settings";
import Help from "@/pages/user/Help";
import Locations from "@/pages/admin/Locations";
import Notifications from "@/pages/user/Notifications";
import Maintenance from "@/pages/user/Maintenance";
import Schedule from "@/pages/user/Schedule";
import UserLocations from "@/pages/user/Locations";
import UserStandards from "@/pages/user/Standards";

import Landing from "@/pages/Landing";
import Login from "@/pages/auth/Login";
import Signup from "@/pages/auth/Signup";
import { useAuth } from "@/lib/store";

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-8 text-center text-muted-foreground">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />; // Or unauthorized page
  }

  return children ? children : <Outlet />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout /></ProtectedRoute>}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/records" element={<Records />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/monitoring" element={<Monitoring />} />
          <Route path="/admin/devices" element={<DeviceFleet />} />
          <Route path="/admin/models" element={<ModelRegistry />} />
          <Route path="/admin/settings" element={<SystemSettings />} />
          <Route path="/admin/locations" element={<Locations />} />
          <Route path="/admin/account" element={<Settings />} />
        </Route>

        {/* User Routes */}
        <Route element={<ProtectedRoute allowedRoles={['user', 'admin']}><UserLayout /></ProtectedRoute>}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/locations" element={<UserLocations />} />
          <Route path="/user/standards" element={<UserStandards />} />
          <Route path="/user/sensors" element={<Sensors />} />
          <Route path="/user/reports" element={<Reports />} />
          <Route path="/user/notifications" element={<Notifications />} />
          <Route path="/user/maintenance" element={<Maintenance />} />
          <Route path="/user/schedule" element={<Schedule />} />
          <Route path="/user/settings" element={<Settings />} />
          <Route path="/user/help" element={<Help />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<div className="p-10 text-center text-2xl font-bold">404 - Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
