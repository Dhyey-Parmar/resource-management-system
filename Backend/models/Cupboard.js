const mongoose = require("mongoose");

const cupboardSchema = new mongoose.Schema({
  resource_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Resource"
  },

  cupboard_name: String,
  total_shelves: Number
});

module.exports = mongoose.model("Cupboard", cupboardSchema);