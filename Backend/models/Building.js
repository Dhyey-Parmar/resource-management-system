const mongoose = require("mongoose");

const buildingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },

  floors: {
    type: Number,
    required: true
  },

  resources: {
    type: Number,
    default: 0
  },

  status: {
    type: String,
    enum: ["Active", "Inactive"],
    default: "Active"
  }
});

module.exports = mongoose.model("Building", buildingSchema);