import { useState, useEffect } from "react";
import { useAuth } from "./authorization.jsx";
import { facilitiesAPI, resourcesAPI } from "../services/api.js";
import "./Resource.css"; // Reuse styling

function Facilities() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [facilities, setFacilities] = useState([]);
  const [resources, setResources] = useState([]);
  const [selectedResource, setSelectedResource] = useState("");
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    resource_id: "",
    facility_name: "",
    details: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [facData, resData] = await Promise.all([
        facilitiesAPI.getAll(),
        resourcesAPI.getAll()
      ]);
      setFacilities(Array.isArray(facData) ? facData : []);
      setResources(Array.isArray(resData) ? resData : []);
      setError("");
    } catch (err) {
      setError("Failed to load facilities: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  /* --------- FILTER --------- */
  const filteredFacilities =
    selectedResource === ""
      ? facilities
      : facilities.filter((f) => {
          const fResId = f.resource_id?._id || f.resource_id || "";
          return fResId === selectedResource;
        });

  /* --------- HANDLERS --------- */
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await facilitiesAPI.update(editingId, formData);
      } else {
        await facilitiesAPI.create(formData);
      }
      fetchData();
      resetForm();
    } catch (err) {
      alert("Error saving facility: " + err.message);
    }
  };

  const handleEdit = (fac) => {
    setFormData({
      resource_id: fac.resource_id?._id || fac.resource_id || "",
      facility_name: fac.facility_name || "",
      details: fac.details || "",
    });
    setEditingId(fac._id || fac.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this facility?")) {
      try {
        await facilitiesAPI.delete(id);
        fetchData();
      } catch (err) {
        alert("Error deleting facility: " + err.message);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      resource_id: "",
      facility_name: "",
      details: "",
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="resources-page">
      <div className="resources-header">
        <h2>Facilities Management</h2>
        <div className="header-actions">
          <select
            value={selectedResource}
            onChange={(e) => setSelectedResource(e.target.value)}
          >
            <option value="">All Assigned Resources</option>
            {resources.map((r) => (
              <option key={r._id} value={r._id}>{r.name}</option>
            ))}
          </select>
          
          {isAdmin && (
            <button className="add-btn" onClick={() => setShowModal(true)}>
              + Add Facility
            </button>
          )}
        </div>
      </div>

      {error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      {/* TABLE */}
      {loading ? (
        <p>Loading facilities...</p>
      ) : (
      <div className="resources-table-container">
        <table className="resources-table">
          <thead>
            <tr>
              <th>Facility Name</th>
              <th>Assigned Resource</th>
              <th>Details</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {filteredFacilities.map((fac) => (
              <tr key={fac._id || fac.id}>
                <td>{fac.facility_name}</td>
                <td>{fac.resource_id?.name || fac.resource_id || "N/A"}</td>
                <td>{fac.details}</td>
                
                {isAdmin && (
                  <td>
                    <button className="action-btn edit" onClick={() => handleEdit(fac)}>
                      Edit
                    </button>
                    <button className="action-btn delete" onClick={() => handleDelete(fac._id || fac.id)}>
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}

            {filteredFacilities.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 4 : 3} style={{ textAlign: "center" }}>
                  No facilities mapped to resources yet.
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
            <h3>{editingId ? "Edit Facility" : "Add Facility"}</h3>

            <form onSubmit={handleSubmit}>
              <select name="resource_id" value={formData.resource_id} onChange={handleChange} required>
                <option value="">Select Resource</option>
                {resources.map((r) => (
                  <option key={r._id} value={r._id}>{r.name}</option>
                ))}
              </select>

              <input name="facility_name" placeholder="E.g., Air Conditioning" value={formData.facility_name} onChange={handleChange} required />
              
              <textarea 
                name="details" 
                placeholder="Details (E.g., 2 Ton Split AC)" 
                value={formData.details} 
                onChange={handleChange} 
                style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ddd" }}
              />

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

export default Facilities;
