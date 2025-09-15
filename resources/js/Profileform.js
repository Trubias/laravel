import React, { useState, useEffect } from "react";
import axios from "axios";
import { createRoot } from "react-dom/client";
import "../sass/ProfileForm.scss";

const API_URL = "http://127.0.0.1:8000/api/profiles";

const ProfileForm = () => {
  const [profiles, setProfiles] = useState([]);
  const [form, setForm] = useState({ fname: "", lname: "", email: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch profiles
  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setProfiles(res.data);
    } catch (err) {
      setMessage("❌ Failed to fetch profiles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle submit (create)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await axios.post(API_URL, form);
      setMessage("✅ Profile added!");
      setForm({ fname: "", lname: "", email: "" });
      fetchProfiles();
    } catch (err) {
      setMessage("❌ Error saving profile");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 2000);
    }
  };

  // Delete profile
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this profile?")) return;
    setLoading(true);
    try {
      await axios.delete(`${API_URL}/${id}`);
      setMessage("✅ Profile deleted!");
      fetchProfiles();
    } catch (err) {
      setMessage("❌ Error deleting profile");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <div className="profile-crud-container">
      <h2>Profile Form</h2>
      {message && <div className="message">{message}</div>}
      <form onSubmit={handleSubmit} className="profile-form">
        <input
          type="text"
          name="fname"
          value={form.fname}
          onChange={handleChange}
          placeholder="First Name"
          required
        />
        <input
          type="text"
          name="lname"
          value={form.lname}
          onChange={handleChange}
          placeholder="Last Name"
          required
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <button type="submit" disabled={loading}>
          Submit
        </button>
      </form>
      <div className="profiles-list">
        {profiles.length === 0 ? (
          <p>No profiles found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {profiles.map((profile) => (
                <tr key={profile.id}>
                  <td>{profile.fname}</td>
                  <td>{profile.lname}</td>
                  <td>{profile.email}</td>
                  <td>
                    <button
                      style={{
                        background: "#dc3545",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        padding: "5px 12px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                      onClick={() => handleDelete(profile.id)}
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

// Mount React app if in Blade view
const container = document.getElementById("profile-crud-root");
if (container) {
  const root = createRoot(container);
  root.render(<ProfileForm />);
}

export default ProfileForm;
