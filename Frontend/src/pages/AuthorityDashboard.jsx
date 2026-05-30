import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PotholeCard from "../components/PotholeCard";
import useAuth from "../hooks/useAuth";
import {
  getAllPotholes,
  getDashboardStats,
  updatePotholeStatus,
} from "../api/potholeApi";
import "../styles/dashboard.css";

function AuthorityDashboard() {

  // Get the logged-in authority's info (including region) from context
  const { user } = useAuth();

  const [potholes, setPotholes] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    fixed: 0,
  });

  const [loading, setLoading] = useState(true);

  // Fetch potholes — backend automatically filters by this authority's region
  async function fetchPotholes() {

    try {

      const data = await getAllPotholes();

      setPotholes(data);

    } catch (error) {

      console.log(error);

    }
  }

  // Fetch dashboard stats — backend automatically filters by this authority's region
  async function fetchStats() {

    try {

      const data = await getDashboardStats();

      setStats(data);

    } catch (error) {

      console.log(error);

    }
  }

  // Update pothole status
  async function handleStatusUpdate(id, status) {

    try {

      await updatePotholeStatus(id, status);

      // Refresh data
      fetchPotholes();
      fetchStats();

    } catch (error) {

      console.log(error);

      alert("Failed to update status");
    }
  }

  // Initial Load
  useEffect(() => {

    async function loadData() {

      setLoading(true);

      await fetchPotholes();
      await fetchStats();

      setLoading(false);
    }

    loadData();

  }, []);

  return (
    <>
      <Navbar />
      <div className="dashboard-page container">
        <header className="dashboard-header">
          <div className="header-info">
            <h1 className="dashboard-title">Authority Dashboard</h1>
            {/* Show the authority's assigned region in the header */}
            <p className="dashboard-subtitle">
              Real-time infrastructure monitoring &mdash;{" "}
              <span className="region-badge">📍 {user?.region || "All Regions"}</span>
            </p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={() => { fetchPotholes(); fetchStats(); }}>
              🔄 Refresh Data
            </button>
          </div>
        </header>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-card stats-total">
            <div className="stats-icon">📊</div>
            <div className="stats-info">
              <span className="stats-label">Total Reports</span>
              <h2 className="stats-value">{stats.total}</h2>
            </div>
          </div>

          <div className="stats-card stats-pending">
            <div className="stats-icon">⏳</div>
            <div className="stats-info">
              <span className="stats-label">Pending Review</span>
              <h2 className="stats-value">{stats.pending}</h2>
            </div>
          </div>

          <div className="stats-card stats-progress">
            <div className="stats-icon">🛠️</div>
            <div className="stats-info">
              <span className="stats-label">In Progress</span>
              <h2 className="stats-value">{stats.inProgress}</h2>
            </div>
          </div>

          <div className="stats-card stats-fixed">
            <div className="stats-icon">✅</div>
            <div className="stats-info">
              <span className="stats-label">Resolved</span>
              <h2 className="stats-value">{stats.fixed}</h2>
            </div>
          </div>
        </section>

        {/* Pothole List Section */}
        <section className="potholes-section">
          <div className="section-header">
            <h2 className="section-title">Pothole Reports</h2>
            {/* Show which region's potholes are being displayed */}
            <div className="filter-hint">
              Showing reports for: <strong>{user?.region || "All Regions"}</strong>
            </div>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Fetching latest reports...</p>
            </div>
          ) : potholes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🍃</div>
              <h3>No Potholes Found</h3>
              <p>Everything looks clear for now!</p>
            </div>
          ) : (
            <div className="potholes-grid">
              {potholes.map((pothole) => (
                <PotholeCard
                  key={pothole._id}
                  pothole={pothole}
                  isAuthority={true}
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

export default AuthorityDashboard;