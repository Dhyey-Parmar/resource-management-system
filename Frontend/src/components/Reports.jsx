import { useState, useEffect } from "react";
import { resourcesAPI, bookingsAPI, maintenanceAPI } from "../services/api.js";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import "./Reports.css";

function Reports() {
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
      console.error("Reports data load error", err);
    } finally {
      setLoading(false);
    }
  };

  const availableResources = resources.filter(r => r.status === "Available" || r.status === "available").length;
  const activeMaintenance = maintenance.filter(m => m.status !== "Completed").length;

  // Chart: Resource Status Breakdown
  const resAvailable = availableResources;
  const resBooked = resources.filter(r => r.status === "Booked").length;
  const resMaintenance = resources.filter(r => r.status === "Maintenance").length;

  const resourceStatusData = [
    { name: 'Available', value: resAvailable, color: '#4CAF50' },
    { name: 'Booked', value: resBooked, color: '#2196F3' },
    { name: 'Maintenance', value: resMaintenance, color: '#F44336' }
  ];

  // Chart: Maintenance Issue Breakdown
  const maintPending = maintenance.filter(m => m.status === "Pending").length;
  const maintProgress = maintenance.filter(m => m.status === "In Progress").length;
  const maintCompleted = maintenance.filter(m => m.status === "Completed").length;

  const maintenanceData = [
    { name: 'Pending', value: maintPending, color: '#f44336' },
    { name: 'In Progress', value: maintProgress, color: '#ff9800' },
    { name: 'Completed', value: maintCompleted, color: '#4caf50' }
  ];

  return (
    <div className="reports-page">
      {/* Header */}
      <div className="reports-header" style={{ marginBottom: "20px" }}>
        <h2>Analytical Reports</h2>
        <p>Advanced metrics and usage statistics mapped to live resources</p>
      </div>

      {loading ? (
        <p>Loading reports data...</p>
      ) : (
      <>
        {/* Summary Cards */}
        <div className="report-cards" style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
          <div className="report-card" style={{ flex: 1, padding: "20px", background: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h3>Total Resources</h3>
            <span style={{ fontSize: "2rem", fontWeight: "bold", color: "#333" }}>{resources.length}</span>
          </div>

          <div className="report-card" style={{ flex: 1, padding: "20px", background: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h3>Total Bookings</h3>
            <span style={{ fontSize: "2rem", fontWeight: "bold", color: "#333" }}>{bookings.length}</span>
          </div>

          <div className="report-card" style={{ flex: 1, padding: "20px", background: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h3>Active Maintenance</h3>
            <span style={{ fontSize: "2rem", fontWeight: "bold", color: "#e91e63" }}>{activeMaintenance}</span>
          </div>

          <div className="report-card" style={{ flex: 1, padding: "20px", background: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h3>Available Resources</h3>
            <span style={{ fontSize: "2rem", fontWeight: "bold", color: "#4caf50" }}>{availableResources}</span>
          </div>
        </div>

        {/* RECHARTS DATA VIZ */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
          <div style={{ flex: 1, background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h3 style={{ marginBottom: "15px", fontSize: "16px", color: "#333" }}>Resource Live Status</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={resourceStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {resourceStatusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{ flex: 1, background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h3 style={{ marginBottom: "15px", fontSize: "16px", color: "#333" }}>Maintenance Pipeline</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={maintenanceData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {maintenanceData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Report Table */}
        <div className="reports-table-container">
          <table className="reports-table" style={{ width: "100%", background: "white", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <thead style={{ background: "#f5f5f5" }}>
              <tr>
                <th style={{ padding: "15px", textAlign: "left" }}>Report Type</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Description</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Status</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "15px" }}>Resource Utilization JSON</td>
                <td style={{ padding: "15px" }}>Raw programmatic dump of resource usages</td>
                <td style={{ padding: "15px" }}><span style={{ color: "green" }}>Ready</span></td>
                <td style={{ padding: "15px" }}>
                  <button style={{ padding: "8px 12px", background: "#f0f0f0", border: "none", borderRadius: "4px", cursor: "pointer" }} onClick={() => console.log(resources)}>Export View (DevTools)</button>
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "15px" }}>Bookings Register JSON</td>
                <td style={{ padding: "15px" }}>Raw programmatic dump of user bookings</td>
                <td style={{ padding: "15px" }}><span style={{ color: "green" }}>Ready</span></td>
                <td style={{ padding: "15px" }}>
                  <button style={{ padding: "8px 12px", background: "#f0f0f0", border: "none", borderRadius: "4px", cursor: "pointer" }} onClick={() => console.log(bookings)}>Export View (DevTools)</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
      )}
    </div>
  );
}

export default Reports;
