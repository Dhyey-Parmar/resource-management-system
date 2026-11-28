import { useState, useEffect } from "react";
import { resourcesAPI, bookingsAPI, maintenanceAPI } from "../services/api.js";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import "./Dashboard.css";

function Dashboard() {
  const [resources, setResources] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resData, bookData, maintData] = await Promise.all([
        resourcesAPI.getAll(),
        bookingsAPI.getAll(),
        maintenanceAPI.getAll()
      ]);
      setResources(Array.isArray(resData) ? resData : []);
      setBookings(Array.isArray(bookData) ? bookData : []);
      setMaintenance(Array.isArray(maintData) ? maintData : []);
    } catch (err) {
      console.error("Dashboard data load error", err);
    } finally {
      setLoading(false);
    }
  };

  const pendingApprovals = bookings.filter(b => b.status === "Pending" || !b.status).length;
  const maintenanceIssues = maintenance.filter(m => m.status !== "Completed").length;
  
  const approved = bookings.filter(b => b.status === "Approved").length;
  const rejected = bookings.filter(b => b.status === "Rejected").length;

  // Chart 1: Bookings Breakdown
  const bookingData = [
    { name: 'Approved', value: approved, color: '#4CAF50' },
    { name: 'Pending', value: pendingApprovals, color: '#FFC107' },
    { name: 'Rejected', value: rejected, color: '#F44336' }
  ];

  // Chart 2: Top Booked Resources
  const bookingCounts = {};
  bookings.forEach(b => {
    const name = b.resource?.name || b.resource || "Unknown";
    bookingCounts[name] = (bookingCounts[name] || 0) + 1;
  });
  const topResourcesData = Object.entries(bookingCounts)
    .map(([name, count]) => ({ name, bookings: count }))
    .sort((a,b) => b.bookings - a.bookings)
    .slice(0, 5);

  let mostBooked = "N/A";
  if (topResourcesData.length > 0) mostBooked = topResourcesData[0].name;

  // Get recent 3 bookings for activity table
  const recentBookings = [...bookings].reverse().slice(0, 3);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <p>Overview of resource usage & system activity</p>
      </div>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          {/* Top Numeric Stats */}
          <div className="dashboard-stats" style={{ marginBottom: "0" }}>
            <div className="dash-card">
              <h4>Total Resources</h4>
              <span>{resources.length}</span>
            </div>

            <div className="dash-card">
              <h4>Total Bookings</h4>
              <span>{bookings.length}</span>
            </div>

            <div className="dash-card">
              <h4>Pending Approvals</h4>
              <span>{pendingApprovals}</span>
            </div>

            <div className="dash-card alert">
              <h4>Maintenance Issues</h4>
              <span>{maintenanceIssues}</span>
            </div>
          </div>

          {/* New Visual Charts */}
          <div className="dashboard-charts" style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            <div className="chart-card" style={{ flex: 1, background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
              <h3 style={{ marginBottom: "15px", fontSize: "16px", color: "#333" }}>Booking Approvals Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={bookingData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {bookingData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card" style={{ flex: 1, background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
              <h3 style={{ marginBottom: "15px", fontSize: "16px", color: "#333" }}>Top Booked Resources</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={topResourcesData}>
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="bookings" fill="#2196F3" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="dashboard-card" style={{ marginTop: "20px" }}>
            <h3>Recent Activity</h3>

            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Resource</th>
                  <th>User</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {recentBookings.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{textAlign: "center"}}>No recent activity</td>
                  </tr>
                ) : (
                  recentBookings.map((b) => (
                    <tr key={b._id || b.id || Math.random()}>
                      <td>{b.resource?.name || b.resource || "N/A"}</td>
                      <td>{b.user?.name || b.bookedBy || "Unknown"}</td>
                      <td>
                        <span className={`status ${(b.status || "pending").toLowerCase()}`}>
                          {b.status || "Pending"}
                        </span>
                      </td>
                      <td>{b.date ? new Date(b.date).toLocaleDateString() : "N/A"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Quick Overview Text Notes */}
          <div className="dashboard-overview" style={{ marginTop: "20px" }}>
            <div className="overview-card">
              <h4>Most Booked Resource</h4>
              <p>{mostBooked}</p>
            </div>

            <div className="overview-card">
              <h4>System Status</h4>
              <p className={maintenanceIssues > 0 ? "warning" : "healthy"}>
                {maintenanceIssues > 0 ? `${maintenanceIssues} Active Issues` : "All systems operational"}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
