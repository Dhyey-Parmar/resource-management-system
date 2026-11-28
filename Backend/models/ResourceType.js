const mongoose = require("mongoose");

const resourceTypeSchema = new mongoose.Schema({
  type_name: {
    type: String,
    required: true,
    unique: true
  }
});

module.exports = mongoose.model("ResourceType", resourceTypeSchema);