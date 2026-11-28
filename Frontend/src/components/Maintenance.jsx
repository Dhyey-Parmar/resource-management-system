import { useState, useEffect } from "react";
import { useAuth } from "./authorization.jsx";
import { maintenanceAPI, resourcesAPI } from "../services/api.js";
import "./Maintenance.css";

function Maintenance() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [records, setRecords] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    resource: "",
    issue: "",
    status: "Pending",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [maintData, resData] = await Promise.all([
        maintenanceAPI.getAll(),
        resourcesAPI.getAll()
      ]);
      setRecords(Array.isArray(maintData) ? maintData : []);
      setResources(Array.isArray(resData) ? resData : []);
      setError("");
    } catch (err) {
      setError("Failed to load data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await maintenanceAPI.create(formData);
      fetchData();
    } catch (err) {
      alert("Error reporting issue: " + err.message);
    }

    setFormData({
      resource: "",
      issue: "",
      status: "Pending",
    });
    setShowModal(false);
  };

  const updateStatus = async (id, status) => {
    try {
      await maintenanceAPI.update(id, { status });
      fetchData();
    } catch (err) {
      alert("Error updating status: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this maintenance record?")) {
      try {
        await maintenanceAPI.delete(id);
        fetchData();
      } catch (err) {
        alert("Error deleting record: " + err.message);
      }
    }
  };

  return (
    <div className="maintenance-page">
      <div className="maintenance-header">
        <div>
          <h2>Maintenance</h2>
          <p>Track and manage maintenance issues</p>
        </div>

        {/* ALL USERS CAN REPORT ISSUE */}
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Report Issue
        </button>
      </div>

      {error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      {loading ? (
        <p>Loading records...</p>
      ) : (
      <div className="maintenance-card">
        <table className="maintenance-table">
          <thead>
            <tr>
              <th>Resource</th>
              <th>Issue</th>
              <th>Reported On</th>
              <th>Reported By</th>
              <th>Status</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} style={{ textAlign: "center" }}>
                  No maintenance records
                </td>
              </tr>
            ) : (
              records.map((rec) => (
                <tr key={rec._id || rec.id}>
                  <td>{rec.resource?.name || rec.resource || "N/A"}</td>
                  <td>{rec.issue}</td>
                  <td>{rec.reportedOn ? new Date(rec.reportedOn).toLocaleDateString() : 'N/A'}</td>
                  <td>{rec.reportedBy?.name || rec.reportedBy || "N/A"}</td>
                  <td>
                    <span
                      className={`status ${(rec.status || 'Pending')
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {rec.status || 'Pending'}
                    </span>
                  </td>

                  {/* ADMIN-ONLY ACTIONS */}
                  {isAdmin && (
                    <td>
                      {rec.status !== "Completed" && (
                        <>
                          <button
                            className="btn approve"
                            onClick={() =>
                              updateStatus(rec._id || rec.id, "In Progress")
                            }
                          >
                            In Progress
                          </button>
                          <button
                            className="btn complete"
                            onClick={() =>
                              updateStatus(rec._id || rec.id, "Completed")
                            }
                          >
                            Complete
                          </button>
                        </>
                      )}

                      <button
                        className="btn delete"
                        onClick={() => handleDelete(rec._id || rec.id)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      )}

      {/* REPORT ISSUE MODAL (ALL USERS) */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Report Maintenance Issue</h3>

            <form onSubmit={handleAdd}>
              <select
                name="resource"
                onChange={handleChange}
                value={formData.resource}
                required
              >
                <option value="">Select Resource</option>
                {resources.map(r => (
                  <option key={r._id} value={r._id}>{r.name}</option>
                ))}
              </select>

              <input
                name="issue"
                placeholder="Issue Description"
                onChange={handleChange}
                value={formData.issue}
                required
              />

              <div className="modal-actions">
                <button type="submit" className="add-btn">
                  Submit
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Maintenance;
