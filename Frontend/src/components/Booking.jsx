import { useState, useEffect } from "react";
import { useAuth } from "./authorization.jsx";
import { bookingsAPI, resourcesAPI } from "../services/api.js";
import "./Booking.css";

function Booking() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [bookings, setBookings] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    resource: "",
    date: "",
    startTime: "",
    endTime: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [bookData, resData] = await Promise.all([
        bookingsAPI.getAll(),
        resourcesAPI.getAll()
      ]);
      setBookings(Array.isArray(bookData) ? bookData : []);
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

  const handleAddBooking = async (e) => {
    e.preventDefault();
    try {
      // Create payload matching backend spec: resource (ID), date, startTime, endTime
      await bookingsAPI.create(formData);
      fetchData();
      setFormData({
        resource: "",
        date: "",
        startTime: "",
        endTime: ""
      });
      setShowModal(false);
    } catch (err) {
      alert("Error creating booking: " + err.message);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await bookingsAPI.update(id, { status });
      fetchData();
    } catch (err) {
      alert("Error updating status: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this booking?")) {
      try {
        await bookingsAPI.delete(id);
        fetchData();
      } catch (err) {
        alert("Error deleting booking: " + err.message);
      }
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-header">
        <div>
          <h2>Bookings</h2>
          <p>Manage and track all resource bookings</p>
        </div>

        {/* ALL USERS CAN REQUEST A BOOKING */}
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + New Booking
        </button>
      </div>

      {error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      {loading ? (
        <p>Loading bookings...</p>
      ) : (
      <div className="booking-card">
        <table className="booking-table">
          <thead>
            <tr>
              <th>Resource</th>
              <th>Booked By</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} style={{ textAlign: "center" }}>
                  No bookings found
                </td>
              </tr>
            ) : (
              bookings.map((b) => (
                <tr key={b._id || b.id}>
                  <td>{b.resource?.name || b.resource || "N/A"}</td>
                  <td>{b.user?.name || b.bookedBy || "N/A"}</td>
                  <td>{b.date ? new Date(b.date).toLocaleDateString() : 'N/A'}</td>
                  <td>{b.startTime} - {b.endTime}</td>
                  <td>
                    <span className={`status ${(b.status || "Pending").toLowerCase()}`}>
                      {b.status || "Pending"}
                    </span>
                  </td>

                  {/* ADMIN-ONLY ACTIONS */}
                  {isAdmin && (
                    <td>
                      {b.status === "Pending" && (
                        <>
                          <button
                            className="btn approve"
                            onClick={() => updateStatus(b._id || b.id, "Approved")}
                          >
                            Approve
                          </button>
                          <button
                            className="btn reject"
                            onClick={() => updateStatus(b._id || b.id, "Rejected")}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        className="btn delete"
                        onClick={() => handleDelete(b._id || b.id)}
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

      {/* BOOKING REQUEST MODAL (ALL USERS) */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>New Booking Request</h3>

            <form onSubmit={handleAddBooking}>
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
                type="date"
                name="date"
                onChange={handleChange}
                value={formData.date}
                required
              />

              <input
                type="time"
                name="startTime"
                onChange={handleChange}
                value={formData.startTime}
                required
              />
              
              <input
                type="time"
                name="endTime"
                onChange={handleChange}
                value={formData.endTime}
                required
              />

              <div className="modal-actions">
                <button type="submit" className="add-btn">
                  Submit Request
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

export default Booking;
