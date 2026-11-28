const Facility = require("../models/facilities");

exports.getFacilities = async (req, res) => {
  const facilities = await Facility.find().populate("resource_id");
  res.json(facilities);
};

exports.addFacility = async (req, res) => {
  try {
    const facility = await Facility.create(req.body);
    res.json(facility);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateFacility = async (req, res) => {
  try {
    const facility = await Facility.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(facility);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteFacility = async (req, res) => {
  try {
    await Facility.findByIdAndDelete(req.params.id);
    res.json({ message: "Facility deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
