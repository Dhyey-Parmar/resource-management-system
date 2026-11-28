const ResourceType = require("../models/ResourceType");

exports.getResourceTypes = async (req, res) => {
  const types = await ResourceType.find();

  res.json(types);
};

exports.getResourceTypeById = async (req, res) => {
  const type = await ResourceType.findById(req.params.id);

  if (!type) {
    return res.status(404).json({ message: "Resource type not found" });
  }

  res.json(type);
};

exports.addResourceType = async (req, res) => {
  const { type_name } = req.body;

  const typeExists = await ResourceType.findOne({ type_name });

  if (typeExists) {
    return res.status(400).json({ message: "Type already exists" });
  }

  const type = await ResourceType.create({ type_name });

  res.json(type);
};

exports.updateResourceType = async (req, res) => {
  const type = await ResourceType.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(type);
};

exports.deleteResourceType = async (req, res) => {
  await ResourceType.findByIdAndDelete(req.params.id);

  res.json({ message: "Resource type deleted" });
};