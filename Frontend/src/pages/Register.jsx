import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import "../styles/register.css";

// Allowed regions for the system
const REGIONS = ["New Town", "Salt Lake", "Bidhannagar"];

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
    region: "", // only required when role = authority
  });

  const [loading, setLoading] = useState(false);

  // Handle Input Change
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  // Handle Register
  async function handleSubmit(e) {
    e.preventDefault();

    // Validate: authority must select a region
    if (formData.role === "authority" && !formData.region) {
      return alert("Please select a region for your authority account.");
    }

    try {

      setLoading(true);

      await registerUser(formData);

      alert("Registration successful");

      navigate("/");

    } catch (error) {

      console.log(error);

      alert(
        error?.response?.data?.message || "Registration failed"
      );

    } finally {

      setLoading(false);

    }
  }

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-header">
          <div className="register-icon">🏢</div>
          <h1 className="register-title">Join the Network</h1>
          <p className="register-subtitle">Register as a Citizen or Authority</p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Role</label>
            <select
              name="role"
              className="form-input"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">Normal User (Citizen)</option>
              <option value="authority">Road Authority</option>
            </select>
          </div>

          {/* Region dropdown — only shown when role is authority */}
          {formData.role === "authority" && (
            <div className="form-group">
              <label className="form-label">Assigned Region</label>
              <select
                name="region"
                className="form-input"
                value={formData.region}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Region --</option>
                {REGIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="username"
              placeholder="John Doe"
              className="form-input"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="register-button btn btn-primary" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="register-footer">
          <p>
            Already have an account? <Link to="/" className="login-link">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;