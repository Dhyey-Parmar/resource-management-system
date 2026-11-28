const mongoose = require("mongoose");

const storageSchema = new mongoose.Schema(
{
  resource: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Resource",
    required: true
  },

  cupboard: {
    type: String,
    required: true
  },

  shelf: {
    type: String,
    required: true
  },

  capacity: {
    type: Number,
    required: true
  },

  used: {
    type: Number,
    default: 0
  },

  status: {
    type: String,
    enum: ["Available", "Full", "Maintenance"],
    default: "Available"
  }
},
{ timestamps: true }
);

module.exports = mongoose.model("Storage", storageSchema);