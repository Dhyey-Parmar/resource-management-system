const mongoose = require("mongoose");

const facilitySchema = new mongoose.Schema({
  resource_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Resource"
  },

  facility_name: String,
  details: String
});

module.exports = mongoose.model("Facility", facilitySchema);