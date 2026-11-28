const Cupboard = require("../models/Cupboard");

exports.getCupboards = async (req, res) => {
  const items = await Cupboard.find().populate("resource_id");
  res.json(items);
};

exports.addCupboard = async (req, res) => {
  try {
    const item = await Cupboard.create(req.body);
    res.json(item);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

exports.updateCupboard = async (req, res) => {
  try {
    const item = await Cupboard.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

exports.deleteCupboard = async (req, res) => {
  try {
    await Cupboard.findByIdAndDelete(req.params.id);
    res.json({ message: "Cupboard deleted" });
  } catch (err) { res.status(400).json({ message: err.message }); }
};
