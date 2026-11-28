const Resource = require("../models/Resource");

exports.getResources = async (req, res) => {
  const resources = await Resource.find()
    .populate("type")
    .populate("building");

  res.json(resources);
};

exports.getResourceById = async (req, res) => {
  const resource = await Resource.findById(req.params.id)
    .populate("type")
    .populate("building");

  if (!resource) {
    return res.status(404).json({ message: "Resource not found" });
  }

  res.json(resource);
};

exports.addResource = async (req, res) => {
  const resource = await Resource.create(req.body);

  res.json(resource);
};

exports.updateResource = async (req, res) => {
  const resource = await Resource.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(resource);
};

exports.deleteResource = async (req, res) => {
  await Resource.findByIdAndDelete(req.params.id);

  res.json({ message: "Resource deleted successfully" });
};