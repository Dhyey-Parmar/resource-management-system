const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  type: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ResourceType",
    required: true
  },

  building: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Building",
    required: true
  },

  floor: {
    type: Number
  },

  status: {
    type: String,
    enum: ["Available", "Booked", "Maintenance"],
    default: "Available"
  }
});

module.exports = mongoose.model("Resource", resourceSchema);