import { useState, useEffect } from "react";
import { resourceTypesAPI } from "../services/api.js";
// Reusing Resource classes for quick unified styling
import "./Resource.css";

function ResourceType() {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    type_name: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const typeData = await resourceTypesAPI.getAll();
      setTypes(Array.isArray(typeData) ? typeData : []);
      setError("");
    } catch (err) {
      setError("Failed to load resource types: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await resourceTypesAPI.update(editingId, formData);
      } else {
        await resourceTypesAPI.create(formData);
      }
      fetchData();
      resetForm();
    } catch (err) {
      alert("Error saving resource type: " + err.message);
    }
  };

  const handleEdit = (type) => {
    setFormData({
      type_name: type.type_name,
    });
    setEditingId(type._id || type.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this resource type?")) {
      try {
        await resourceTypesAPI.delete(id);
        fetchData();
      } catch (err) {
        alert("Error deleting resource type: " + err.message);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      type_name: "",
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="resources-page">
      <div className="resources-header">
        <h2>Resource Types</h2>
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add Type
        </button>
      </div>

      {error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      {/* TABLE */}
      {loading ? (
        <p>Loading types...</p>
      ) : (
      <div className="resources-table-container">
        <table className="resources-table">
          <thead>
            <tr>
              <th>Type Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {types.map((t) => (
              <tr key={t._id || t.id}>
                <td>{t.type_name}</td>
                <td>
                  <button className="action-btn edit" onClick={() => handleEdit(t)}>
                    Edit
                  </button>
                  <button className="action-btn delete" onClick={() => handleDelete(t._id || t.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {types.length === 0 && (
              <tr>
                <td colSpan="2" style={{ textAlign: "center" }}>
                  No resource types found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingId ? "Edit Resource Type" : "Add Resource Type"}</h3>

            <form onSubmit={handleSubmit}>
              <input name="type_name" placeholder="E.g., Computer Lab" value={formData.type_name} onChange={handleChange} required />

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

export default ResourceType;
