const Building = require("../models/Building");

exports.getBuildings = async (req, res) => {
  const buildings = await Building.find();

  res.json(buildings);
};

exports.getBuildingById = async (req, res) => {
  const building = await Building.findById(req.params.id);

  if (!building) {
    return res.status(404).json({ message: "Building not found" });
  }

  res.json(building);
};

exports.addBuilding = async (req, res) => {
  const { name, floors, resources, status } = req.body;

  const buildingExists = await Building.findOne({ name });

  if (buildingExists) {
    return res.status(400).json({ message: "Building already exists" });
  }

  const building = await Building.create({
    name,
    floors,
    resources,
    status
  });

  res.json(building);
};

exports.updateBuilding = async (req, res) => {
  const building = await Building.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(building);
};

exports.deleteBuilding = async (req, res) => {
  await Building.findByIdAndDelete(req.params.id);

  res.json({ message: "Building deleted successfully" });
};