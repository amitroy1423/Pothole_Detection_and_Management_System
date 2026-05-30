// models/pothole.model.js
const mongoose = require("mongoose");

const potholeSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: true,
    },

    location: {
      lat: Number,
      lng: Number,
    },

    description: String,

    severity: {
      type: String,
      enum: ["minor", "moderate", "severe"],
    },

    status: {
      type: String,
      enum: ["pending", "in_progress", "fixed"],
      default: "pending",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },

    region: {
      type: String,
      enum: ["New Town", "Salt Lake", "Bidhannagar"],
      required: true,
    },
  },
  { timestamps: true }
);

const potholeModel = mongoose.model("Pothole", potholeSchema);
module.exports = potholeModel;