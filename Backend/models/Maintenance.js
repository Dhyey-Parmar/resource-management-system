const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema({

  resource: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Resource",
    required: true
  },

  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  issue: {
    type: String,
    required: true
  },

  reportedOn: {
    type: Date,
    default: Date.now
  },

  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed"],
    default: "Pending"
  }

},
{ timestamps: true });

module.exports = mongoose.model("Maintenance", maintenanceSchema);