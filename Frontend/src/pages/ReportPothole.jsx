import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PotholeCard from "../components/PotholeCard";
import { reportPothole, getMyReports } from "../api/potholeApi";
import "../styles/report.css";

// Allowed regions for manual selection
const REGIONS = ["New Town", "Salt Lake", "Bidhannagar"];

function ReportPothole() {

  const [formData, setFormData] = useState({
    description: "",
    severity: "minor",
    region: "", // region is required for every report
  });

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [location, setLocation] = useState({
    lat: "",
    lng: "",
  });

  const [myReports, setMyReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  // Get User Location
  useEffect(() => {

    navigator.geolocation.getCurrentPosition(
      (position) => {

        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });

      },
      (error) => {

        console.log(error);

        alert("Location access denied");
      }
    );

    fetchUserReports();

  }, []);

  // Fetch My Reports
  async function fetchUserReports() {
    try {
      setReportsLoading(true);
      const data = await getMyReports();
      setMyReports(data);
    } catch (error) {
      console.log(error);
    } finally {
      setReportsLoading(false);
    }
  }

  // Handle Input Change
  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  }

  // Handle Image Change
  function handleImageChange(e) {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  }

  // Handle Submit
  async function handleSubmit(e) {

    e.preventDefault();

    if (!image) {
      return alert("Please upload an image");
    }

    // Validate region selection
    if (!formData.region) {
      return alert("Please select a region for the pothole report");
    }

    try {

      setLoading(true);

      const data = new FormData();

      data.append("image", image);
      data.append("description", formData.description);
      data.append("severity", formData.severity);
      data.append("lat", location.lat);
      data.append("lng", location.lng);
      // Include region in the report payload
      data.append("region", formData.region);

      const response = await reportPothole(data);

      console.log(response);

      alert("Pothole reported successfully");

      // Reset form
      setFormData({
        description: "",
        severity: "minor",
        region: "",
      });

      setImage(null);
      setImagePreview(null);
      fetchUserReports();

    } catch (error) {

      console.log(error);

      alert(
        error?.response?.data?.message ||
        "Failed to report pothole"
      );

    } finally {

      setLoading(false);

    }
  }

  return (
    <>
      <Navbar />
      <div className="report-page container">
        <div className="report-card">
          <div className="report-header">
            <h1 className="report-title">Report a Pothole</h1>
            <p className="report-subtitle">Help us improve the city by reporting road hazards</p>
          </div>

          <form className="report-form" onSubmit={handleSubmit}>
            <div className="form-sections">
              {/* Left Side: Upload */}
              <div className="form-section-left">
                <div className="form-group">
                  <label className="form-label">Evidence Image</label>
                  <div className="image-upload-container">
                    {imagePreview ? (
                      <div className="image-preview-wrapper">
                        <img src={imagePreview} alt="Preview" className="image-preview" />
                        <button type="button" className="remove-image" onClick={() => { setImage(null); setImagePreview(null); }}>×</button>
                      </div>
                    ) : (
                      <label className="upload-placeholder">
                        <input
                          type="file"
                          accept="image/*"
                          className="file-input-hidden"
                          onChange={handleImageChange}
                          required
                        />
                        <div className="upload-content">
                          <span className="upload-icon">📸</span>
                          <span>Click to upload image</span>
                          <span className="upload-hint">JPG, PNG or GIF (max. 10MB)</span>
                        </div>
                      </label>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side: Details */}
              <div className="form-section-right">
                {/* Region Selection — required for every report */}
                <div className="form-group">
                  <label className="form-label">Region</label>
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

                <div className="form-group">
                  <label className="form-label">Severity Level</label>
                  <select
                    name="severity"
                    className="form-input"
                    value={formData.severity}
                    onChange={handleChange}
                  >
                    <option value="minor">Low Severity (Small crack/hole)</option>
                    <option value="moderate">Medium Severity (Significant impact)</option>
                    <option value="severe">High Severity (Dangerous/Large)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    name="description"
                    placeholder="Provide details about the location or hazard..."
                    className="form-textarea"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                  />
                </div>

                <div className="location-info-box">
                  <div className="location-icon">📍</div>
                  <div className="location-details">
                    <p className="location-label">Detected Location</p>
                    <p className="location-coords">
                      {location.lat ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "Detecting location..."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-footer">
              <button type="submit" className="report-button btn btn-primary" disabled={loading}>
                {loading ? "Submitting..." : "Submit Official Report"}
              </button>
            </div>
          </form>
        </div>

        {/* My Reports Section */}
        <section className="my-reports-section">
          <div className="section-header">
            <h2 className="section-title">Your Recent Reports</h2>
            <div className="filter-hint">Manage your submitted hazard reports</div>
          </div>

          {reportsLoading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Fetching your reports...</p>
            </div>
          ) : myReports.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No Reports Yet</h3>
              <p>You haven't reported any potholes yet.</p>
            </div>
          ) : (
            <div className="potholes-grid">
              {myReports.map((pothole) => (
                <PotholeCard
                  key={pothole._id}
                  pothole={pothole}
                  isAuthority={false}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

export default ReportPothole;