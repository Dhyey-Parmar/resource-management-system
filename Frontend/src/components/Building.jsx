import { useState, useEffect } from "react";
import { useAuth } from "./authorization.jsx";
import { buildingsAPI } from "../services/api.js";
import "./Building.css";

function Building() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    floors: "",
    resources: "",
    status: "Active",
  });

  useEffect(() => {
    fetchBuildings();
  }, []);

  const fetchBuildings = async () => {
    try {
      setLoading(true);
      const data = await buildingsAPI.getAll();
      setBuildings(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError("Failed to load buildings: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const total = buildings.length;
  const active = buildings.filter(b => b.status === "Active").length;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await buildingsAPI.update(editingId, formData);
      } else {
        await buildingsAPI.create({
          ...formData,
          floors: Number(formData.floors),
          resources: Number(formData.resources)
        });
      }
      fetchBuildings();
      resetForm();
    } catch(err) {
      alert("Error saving building: " + err.message);
    }
  };

  const handleEdit = (building) => {
    setFormData({
      name: building.name,
      floors: building.floors,
      resources: building.resources || 0,
      status: building.status || "Active",
    });
    setEditingId(building._id || building.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this building?")) {
      try {
        await buildingsAPI.delete(id);
        fetchBuildings();
      } catch (err) {
        alert("Error deleting building: " + err.message);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      floors: "",
      resources: "",
      status: "Active",
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="building-page">
      <div className="building-header">
        <h2>Buildings</h2>
        {isAdmin && (
          <button className="add-btn" onClick={() => setShowModal(true)}>
            + Add Building
          </button>
        )}
      </div>

      {error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      {/* STATS */}
      <div className="building-stats">
        <div className="stat-card">
          <h4>Total Buildings</h4>
          <span>{total}</span>
        </div>

        <div className="stat-card success">
          <h4>Active</h4>
          <span>{active}</span>
        </div>

        <div className="stat-card danger">
          <h4>Inactive</h4>
          <span>{total - active}</span>
        </div>
      </div>

      {/* TABLE */}
      {loading ? (
        <p>Loading buildings...</p>
      ) : (
      <div className="building-table-container">
        <table className="building-table">
          <thead>
            <tr>
              <th>Building Name</th>
              <th>Floors</th>
              <th>Total Resources</th>
              <th>Status</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {buildings.map((b) => (
              <tr key={b._id || b.id}>
                <td>{b.name}</td>
                <td>{b.floors}</td>
                <td>{b.resources || 0}</td>
                <td>
                  <span className={`status ${(b.status || "active").toLowerCase()}`}>
                    {b.status || "Active"}
                  </span>
                </td>

                {isAdmin && (
                  <td>
                    <button
                      className="action-btn edit"
                      onClick={() => handleEdit(b)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => handleDelete(b._id || b.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}

            {buildings.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 5 : 4} style={{textAlign: "center"}}>
                  No buildings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      )}

      {/* MODAL */}
      {isAdmin && showModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingId ? "Edit Building" : "Add Building"}</h3>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Building Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="floors"
                placeholder="Number of Floors"
                value={formData.floors}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="resources"
                placeholder="Total Resources"
                value={formData.resources}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <div className="modal-actions">
                <button type="submit" className="add-btn">
                  {editingId ? "Update" : "Save"}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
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

export default Building;
