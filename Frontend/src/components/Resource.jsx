import { useState, useEffect } from "react";
import { useAuth } from "./authorization.jsx";
import { resourcesAPI, buildingsAPI, resourceTypesAPI } from "../services/api.js";
import "./Resource.css";

function Resource() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [search, setSearch] = useState("");
  const [resources, setResources] = useState([]);
  
  // Need to fetch types and buildings for the dropdowns
  const [types, setTypes] = useState([]);
  const [buildings, setBuildings] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    type: "", // Will store ObjectId
    building: "", // Will store ObjectId
    floor: "",
    status: "Available",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resData, typeData, bldgData] = await Promise.all([
        resourcesAPI.getAll(),
        resourceTypesAPI.getAll(),
        buildingsAPI.getAll()
      ]);
      setResources(Array.isArray(resData) ? resData : []);
      setTypes(Array.isArray(typeData) ? typeData : []);
      setBuildings(Array.isArray(bldgData) ? bldgData : []);
      setError("");
    } catch (err) {
      setError("Failed to load data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  /* --------- STATS --------- */
  const total = resources.length;
  const available = resources.filter(r => r.status === "Available").length;
  const booked = resources.filter(r => r.status === "Booked").length;
  const maintenance = resources.filter(r => r.status === "Maintenance").length;

  /* --------- FILTER --------- */
  const filteredResources = resources.filter((r) => {
    const rName = r.name || "";
    const rType = r.type?.name || r.type || "";
    const rBuilding = r.building?.name || r.building || "";
    return (
      rName.toLowerCase().includes(search.toLowerCase()) ||
      rType.toLowerCase().includes(search.toLowerCase()) ||
      rBuilding.toLowerCase().includes(search.toLowerCase())
    );
  });

  /* --------- HANDLERS --------- */
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        floor: Number(formData.floor || 0)
      };

      if (editingId) {
        await resourcesAPI.update(editingId, payload);
      } else {
        await resourcesAPI.create(payload);
      }
      fetchData(); // Refresh list after save
      resetForm();
    } catch (err) {
      alert("Error saving resource: " + err.message);
    }
  };

  const handleEdit = (resource) => {
    setFormData({
      name: resource.name || "",
      type: resource.type?._id || resource.type || "",
      building: resource.building?._id || resource.building || "",
      floor: resource.floor || "",
      status: resource.status || "Available",
    });
    setEditingId(resource._id || resource.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this resource?")) {
      try {
        await resourcesAPI.delete(id);
        fetchData();
      } catch (err) {
        alert("Error deleting resource: " + err.message);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      type: "",
      building: "",
      floor: "",
      status: "Available",
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="resources-page">
      <div className="resources-header">
        <h2>Resources</h2>
        {isAdmin && (
          <button className="add-btn" onClick={() => setShowModal(true)}>
            + Add Resource
          </button>
        )}
      </div>

      {error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      {/* STATS */}
      <div className="resource-stats">
        <div className="stat-card">
          <h4>Total</h4>
          <span>{total}</span>
        </div>
        <div className="stat-card success">
          <h4>Available</h4>
          <span>{available}</span>
        </div>
        <div className="stat-card warning">
          <h4>Booked</h4>
          <span>{booked}</span>
        </div>
        <div className="stat-card danger">
          <h4>Maintenance</h4>
          <span>{maintenance}</span>
        </div>
      </div>

      {/* SEARCH */}
      <div className="resource-search">
        <input
          placeholder="Search resources by name, type or building..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      {loading ? (
        <p>Loading resources...</p>
      ) : (
      <div className="resources-table-container">
        <table className="resources-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Building</th>
              <th>Floor</th>
              <th>Status</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {filteredResources.map((res) => (
              <tr key={res._id || res.id}>
                <td>{res.name}</td>
                <td>{res.type?.type_name || res.type || "N/A"}</td>
                <td>{res.building?.name || res.building || "N/A"}</td>
                <td>{res.floor}</td>
                <td>
                  <span className={`status ${(res.status || "").toLowerCase()}`}>
                    {res.status}
                  </span>
                </td>

                {isAdmin && (
                  <td>
                    <button className="action-btn edit" onClick={() => handleEdit(res)}>
                      Edit
                    </button>
                    <button className="action-btn delete" onClick={() => handleDelete(res._id || res.id)}>
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}

            {filteredResources.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} style={{ textAlign: "center" }}>
                  No resources found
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
            <h3>{editingId ? "Edit Resource" : "Add Resource"}</h3>

            <form onSubmit={handleSubmit}>
              <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
              
              <select name="type" value={formData.type} onChange={handleChange} required>
                <option value="">Select Resource Type</option>
                {types.map(t => <option key={t._id} value={t._id}>{t.type_name || t._id}</option>)}
              </select>

              <select name="building" value={formData.building} onChange={handleChange} required>
                <option value="">Select Building</option>
                {buildings.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
              </select>

              <input name="floor" type="number" placeholder="Floor" value={formData.floor} onChange={handleChange} />

              <select name="status" value={formData.status} onChange={handleChange}>
                <option>Available</option>
                <option>Booked</option>
                <option>Maintenance</option>
              </select>

              <div className="modal-actions">
                <button type="submit" className="add-btn">Save</button>
                <button type="button" className="cancel-btn" onClick={resetForm}>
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

export default Resource;
