const Shelf = require("../models/shelf");

exports.getShelves = async (req, res) => {
  const items = await Shelf.find().populate("cupboard_id");
  res.json(items);
};

exports.addShelf = async (req, res) => {
  try {
    const item = await Shelf.create(req.body);
    res.json(item);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

exports.updateShelf = async (req, res) => {
  try {
    const item = await Shelf.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

exports.deleteShelf = async (req, res) => {
  try {
    await Shelf.findByIdAndDelete(req.params.id);
    res.json({ message: "Shelf deleted" });
  } catch (err) { res.status(400).json({ message: err.message }); }
};
