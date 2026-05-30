import api from "./axios";

// Report pothole
export const reportPothole = async (formData) => {
  const response = await api.post("/potholes/report", formData);
  return response.data;
};

// Get all potholes
export const getAllPotholes = async () => {
  const response = await api.get("/potholes");
  return response.data;
};

// Update status
export const updatePotholeStatus = async (id, status) => {
  const response = await api.put(`/potholes/${id}/status`, {
    status,
  });

  return response.data;
};

// Get dashboard stats
export const getDashboardStats = async () => {
  const response = await api.get("/potholes/stats/summary");
  return response.data;
};

// Get my reports
export const getMyReports = async () => {
  const response = await api.get("/potholes/my-reports");
  return response.data;
};