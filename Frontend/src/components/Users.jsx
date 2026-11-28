import { useState, useEffect } from "react";
import { usersAPI } from "../services/api.js";
import "./Users.css";

function Users() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "user",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await usersAPI.getAll();
      setUsers(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError("Failed to load users: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  /* -------- Handlers -------- */

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const openAdd = () => {
    setEditId(null);
    setFormData({ name: "", email: "", role: "user" });
    setShowModal(true);
  };

  const openEdit = (user) => {
    setEditId(user._id || user.id);
    setFormData({ name: user.name, email: user.email, role: user.role });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      try {
        await usersAPI.update(editId, formData);
        fetchUsers();
        setShowModal(false);
      } catch (err) {
        alert("Error updating user: " + err.message);
      }
    } else {
      alert("Please ask new users to sign up via the Register page instead.");
    }
  };

  const toggleStatus = (id) => {
    alert("Toggling status is currently unsupported by the API.");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this user?")) {
      try {
        await usersAPI.delete(id);
        fetchUsers();
      } catch (err) {
        alert("Error deleting user: " + err.message);
      }
    }
  };

  /* -------- Filters & Stats -------- */

  const filteredUsers = users.filter(
    (u) =>
      (u.name && u.name.toLowerCase().includes(search.toLowerCase())) ||
      (u.email && u.email.toLowerCase().includes(search.toLowerCase()))
  );

  const activeCount = users.filter(u => u.status !== "Inactive").length;

  /* -------- UI -------- */

  return (
    <div className="users-page">
      <div className="users-header">
        <h2>Users Management</h2>
        <button className="add-btn" onClick={openAdd}>+ Add User</button>
      </div>

      {error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      {/* Stats */}
      <div className="user-stats">
        <div className="stat-card">
          <h4>Total Users</h4>
          <span>{users.length}</span>
        </div>
        <div className="stat-card">
          <h4>Active Users</h4>
          <span>{activeCount}</span>
        </div>
        <div className="stat-card">
          <h4>Inactive Users</h4>
          <span>{users.length - activeCount}</span>
        </div>
      </div>

      {/* Search */}
      <div className="user-search">
        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading users...</p>
      ) : (
      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map(user => (
              <tr key={user._id || user.id}>
                <td>
                  <div className="user-name">
                    <div className="avatar">{(user.name || "?").charAt(0).toUpperCase()}</div>
                    {user.name}
                  </div>
                </td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <span className={`status ${(user.status || "active").toLowerCase()}`}>
                    {user.status || "Active"}
                  </span>
                </td>
                <td className="actions">
                  <button className="action-btn edit" onClick={() => openEdit(user)}>Edit</button>
                  <button className="action-btn delete" onClick={() => handleDelete(user._id || user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr><td colSpan="5" style={{textAlign:"center"}}>No users found</td></tr>
            )}
          </tbody>
        </table>
      </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editId ? "Edit User" : "Add User"}</h3>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>

              <div className="modal-actions">
                <button type="submit" className="add-btn">Save</button>
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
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

export default Users;
