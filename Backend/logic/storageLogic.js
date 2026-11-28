const Storage = require("../models/Storage");

exports.getStorage = async (req, res) => {

  const storage = await Storage.find()
    .populate("resource");

  res.json(storage);
};


exports.addStorage = async (req, res) => {

  const storage = await Storage.create(req.body);

  res.json(storage);
};


exports.updateStorage = async (req, res) => {

  const storage = await Storage.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(storage);
};


exports.deleteStorage = async (req, res) => {

  await Storage.findByIdAndDelete(req.params.id);

  res.json({ message: "Storage deleted successfully" });
};