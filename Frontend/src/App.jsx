import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Resource from "./components/Resource.jsx";
import Storage from "./components/Storage.jsx";
import Booking from "./components/Booking.jsx";
import Maintenance from "./components/Maintenance.jsx";
import Reports from "./components/Reports.jsx";
import Users from "./components/Users.jsx";
import Building from "./components/Building.jsx";
import AdminRoute from "./components/adminroute.jsx";
import ResourceType from "./components/ResourceType.jsx";
import Facilities from "./components/Facilities.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>

          {/* Common Routes (Admin + User) */}
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="resources" element={<Resource />} />
          <Route path="storage" element={<Storage />} />
          <Route path="bookings" element={<Booking />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="buildings" element={<Building />} />
          <Route path="facilities" element={<Facilities />} />

          {/* Admin Only Routes */}
          <Route
            path="users"
            element={
              <AdminRoute>
                <Users />
              </AdminRoute>
            }
          />
          <Route
            path="reports"
            element={
              <AdminRoute>
                <Reports />
              </AdminRoute>
            }
          />
          <Route
            path="resource-types"
            element={
              <AdminRoute>
                <ResourceType />
              </AdminRoute>
            }
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
