const Pothole = require("../models/pothole.model");
const { uploadImage } = require("../services/storage.service");

// 🟢 USER: Report pothole
async function reportPothole(req, res) {
  try {
    const { description, severity, lat, lng, region } = req.body;

    // Validate region
    const allowedRegions = ["New Town", "Salt Lake", "Bidhannagar"];
    if (!region || !allowedRegions.includes(region)) {
      return res.status(400).json({ message: "A valid region is required" });
    }

    // Check if file exists
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    // Upload image to ImageKit
    const imageUrl = await uploadImage(req.file);

    // Save pothole with region
    const pothole = await Pothole.create({
      imageUrl,
      location: {
        lat: Number(lat),
        lng: Number(lng),
      },
      description,
      severity,
      region,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Pothole reported successfully",
      data: pothole,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟢 AUTHORITY: Get all potholes — filtered by the authority's own region
async function getAllPotholes(req, res) {
  try {
    const potholes = await Pothole.find({ region: req.user.region })
      .populate("createdBy", "email")
      .sort({ createdAt: -1 });

    res.json(potholes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟢 AUTHORITY: Update status
async function updateStatus(req, res) {
  try {
    const { status } = req.body;

    if (!["pending", "in_progress", "fixed"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    // const pothole = await Pothole.findByIdAndUpdate(
    //   req.params.id,
    //   { status },
    //   { new: true }
    // );
    const pothole = await Pothole.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: "after" }
    );

    if (!pothole) {
      return res.status(404).json({ message: "Pothole not found" });
    }

    res.json({
      message: "Status updated",
      data: pothole,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟢 AUTHORITY: Dashboard stats — filtered by the authority's own region
async function getStats(req, res) {
  try {
    const regionFilter = { region: req.user.region };

    const total = await Pothole.countDocuments(regionFilter);
    const pending = await Pothole.countDocuments({ ...regionFilter, status: "pending" });
    const inProgress = await Pothole.countDocuments({ ...regionFilter, status: "in_progress" });
    const fixed = await Pothole.countDocuments({ ...regionFilter, status: "fixed" });

    res.json({
      total,
      pending,
      inProgress,
      fixed,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟢 USER: Get my reported potholes
async function getMyReports(req, res) {
  try {
    const potholes = await Pothole.find({ createdBy: req.user.id })
      .sort({ createdAt: -1 });

    res.json(potholes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { reportPothole, getAllPotholes, updateStatus, getStats, getMyReports };
