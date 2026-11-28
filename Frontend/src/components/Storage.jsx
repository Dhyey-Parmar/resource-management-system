import { useState, useEffect } from "react";
import { useAuth } from "./authorization.jsx";
import { cupboardsAPI, shelvesAPI, resourcesAPI } from "../services/api.js";
import "./Storage.css";

function Storage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [activeTab, setActiveTab] = useState("cupboards");

  const [cupboards, setCupboards] = useState([]);
  const [shelves, setShelves] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [cupData, shelfData, resData] = await Promise.all([
        cupboardsAPI.getAll(),
        shelvesAPI.getAll(),
        resourcesAPI.getAll(),
      ]);
      setCupboards(Array.isArray(cupData) ? cupData : []);
      setShelves(Array.isArray(shelfData) ? shelfData : []);
      setResources(Array.isArray(resData) ? resData : []);
      setError("");
    } catch (err) {
      setError("Failed to load storage data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ---------- HANDLERS ---------- */
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (activeTab === "cupboards") {
        const payload = { ...formData, total_shelves: Number(formData.total_shelves) };
        if (editingId) await cupboardsAPI.update(editingId, payload);
        else await cupboardsAPI.create(payload);
      } else {
        const payload = { ...formData, shelf_number: Number(formData.shelf_number), capacity: Number(formData.capacity) };
        if (editingId) await shelvesAPI.update(editingId, payload);
        else await shelvesAPI.create(payload);
      }
      fetchData();
      resetForm();
    } catch (err) {
      alert("Error saving: " + err.message);
    }
  };

  const handleEdit = (item) => {
    if (activeTab === "cupboards") {
      setFormData({
        resource_id: item.resource_id?._id || item.resource_id || "",
        cupboard_name: item.cupboard_name || "",
        total_shelves: item.total_shelves || "",
      });
    } else {
      setFormData({
        cupboard_id: item.cupboard_id?._id || item.cupboard_id || "",
        shelf_number: item.shelf_number || "",
        capacity: item.capacity || "",
        description: item.description || "",
      });
    }
    setEditingId(item._id || item.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Delete this ${activeTab === "cupboards" ? "cupboard" : "shelf"}?`)) {
      try {
        if (activeTab === "cupboards") await cupboardsAPI.delete(id);
        else await shelvesAPI.delete(id);
        fetchData();
      } catch (err) {
        alert("Error deleting: " + err.message);
      }
    }
  };

  const openAddModal = () => {
    if (activeTab === "cupboards") {
      setFormData({ resource_id: "", cupboard_name: "", total_shelves: "" });
    } else {
      setFormData({ cupboard_id: "", shelf_number: "", capacity: "", description: "" });
    }
    setEditingId(null);
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({});
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="storage-page">
      <div className="storage-header">
        <h2>Storage Infrastructure</h2>
        {isAdmin && (
          <button className="add-btn" onClick={openAddModal}>
            + Add {activeTab === "cupboards" ? "Cupboard" : "Shelf"}
          </button>
        )}
      </div>

      <div className="tabs" style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button
          className={activeTab === "cupboards" ? "tab-active" : "tab"}
          style={{ padding: "10px 20px", cursor: "pointer", fontWeight: activeTab === "cupboards" ? 'bold' : 'normal' }}
          onClick={() => handleTabChange("cupboards")}
        >
          Cupboards
        </button>
        <button
          className={activeTab === "shelves" ? "tab-active" : "tab"}
          style={{ padding: "10px 20px", cursor: "pointer", fontWeight: activeTab === "shelves" ? 'bold' : 'normal' }}
          onClick={() => handleTabChange("shelves")}
        >
          Shelves
        </button>
      </div>

      {error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      {/* ===== TABLE ===== */}
      {loading ? (
        <p>Loading storage data...</p>
      ) : (
      <div className="storage-table-container">
        {activeTab === "cupboards" && (
          <table className="storage-table">
            <thead>
              <tr>
                <th>Cupboard Name</th>
                <th>Located in Resource</th>
                <th>Total Shelves</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {cupboards.map((c) => (
                <tr key={c._id || c.id}>
                  <td>{c.cupboard_name}</td>
                  <td>{c.resource_id?.name || c.resource_id || "N/A"}</td>
                  <td>{c.total_shelves}</td>
                  {isAdmin && (
                    <td>
                      <button className="action-btn edit" onClick={() => handleEdit(c)}>Edit</button>
                      <button className="action-btn delete" onClick={() => handleDelete(c._id || c.id)}>Delete</button>
                    </td>
                  )}
                </tr>
              ))}
              {cupboards.length === 0 && (
                <tr>
                  <td colSpan={isAdmin ? 4 : 3} style={{ textAlign: "center" }}>No cupboards found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}

        {activeTab === "shelves" && (
          <table className="storage-table">
            <thead>
              <tr>
                <th>Inside Cupboard</th>
                <th>Shelf Number</th>
                <th>Capacity</th>
                <th>Description</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {shelves.map((s) => (
                <tr key={s._id || s.id}>
                  <td>{s.cupboard_id?.cupboard_name || s.cupboard_id || "N/A"}</td>
                  <td>{s.shelf_number}</td>
                  <td>{s.capacity}</td>
                  <td>{s.description}</td>
                  {isAdmin && (
                    <td>
                      <button className="action-btn edit" onClick={() => handleEdit(s)}>Edit</button>
                      <button className="action-btn delete" onClick={() => handleDelete(s._id || s.id)}>Delete</button>
                    </td>
                  )}
                </tr>
              ))}
              {shelves.length === 0 && (
                <tr>
                  <td colSpan={isAdmin ? 5 : 4} style={{ textAlign: "center" }}>No shelves found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
      )}

      {/* ===== MODAL ===== */}
      {isAdmin && showModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingId ? "Edit" : "Add"} {activeTab === "cupboards" ? "Cupboard" : "Shelf"}</h3>

            <form onSubmit={handleSubmit}>
              {activeTab === "cupboards" ? (
                <>
                  <select name="resource_id" value={formData.resource_id} onChange={handleChange} required>
                    <option value="">Select Location (Resource)</option>
                    {resources.map((r) => <option key={r._id} value={r._id}>{r.name}</option>)}
                  </select>
                  <input name="cupboard_name" placeholder="Cupboard Name (e.g. C1)" value={formData.cupboard_name} onChange={handleChange} required />
                  <input type="number" name="total_shelves" placeholder="Total Shelves" value={formData.total_shelves} onChange={handleChange} required />
                </>
              ) : (
                <>
                  <select name="cupboard_id" value={formData.cupboard_id} onChange={handleChange} required>
                    <option value="">Select Cupboard</option>
                    {cupboards.map((c) => <option key={c._id} value={c._id}>{c.cupboard_name}</option>)}
                  </select>
                  <input type="number" name="shelf_number" placeholder="Shelf Number" value={formData.shelf_number} onChange={handleChange} required />
                  <input type="number" name="capacity" placeholder="Capacity (items)" value={formData.capacity} onChange={handleChange} required />
                  <textarea name="description" placeholder="Description/Use" value={formData.description} onChange={handleChange} style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ddd" }} />
                </>
              )}

              <div className="modal-actions">
                <button type="submit" className="add-btn">{editingId ? "Update" : "Save"}</button>
                <button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Storage;
