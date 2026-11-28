const mongoose = require("mongoose");

const shelfSchema = new mongoose.Schema({
  cupboard_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cupboard"
  },

  shelf_number: Number,
  capacity: Number,
  description: String
});

module.exports = mongoose.model("Shelf", shelfSchema);