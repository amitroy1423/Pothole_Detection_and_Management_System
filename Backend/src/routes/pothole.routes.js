const express = require("express");
const router = express.Router();

const { authUser } = require("../middleware/auth.middleware");
const { authorizeRoles } = require("../middleware/role.middleware");
const upload = require("../middleware/upload.middleware");

const {
  reportPothole,
  getAllPotholes,
  updateStatus,
  getStats,
  getMyReports,
} = require("../controllers/pothole.controller");


// 👤 USER → report pothole
router.post(
  "/report",
  authUser,
  authorizeRoles("user"),
  upload.single("image"),
  reportPothole
);


// 👤 USER → get my reports
router.get(
  "/my-reports",
  authUser,
  authorizeRoles("user"),
  getMyReports
);


// 🏢 AUTHORITY → get all potholes
router.get(
  "/",
  authUser,
  authorizeRoles("authority"),
  getAllPotholes
);


// 🏢 AUTHORITY → update status
router.put(
  "/:id/status",
  authUser,
  authorizeRoles("authority"),
  updateStatus
);


// 🏢 AUTHORITY → dashboard stats
router.get(
  "/stats/summary",
  authUser,
  authorizeRoles("authority"),
  getStats
);

module.exports = router;