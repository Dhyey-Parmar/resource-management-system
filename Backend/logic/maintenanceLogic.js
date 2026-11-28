const Maintenance = require("../models/Maintenance");

exports.getMaintenance = async (req, res) => {

  const records = await Maintenance.find()
    .populate("resource")
    .populate("reportedBy", "name email");

  res.json(records);
};


exports.reportIssue = async (req, res) => {

  const record = await Maintenance.create({
    resource: req.body.resource,
    issue: req.body.issue,
    reportedBy: req.user.id
  });

  res.json(record);
};


exports.updateStatus = async (req, res) => {

  const record = await Maintenance.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(record);
};


exports.deleteRecord = async (req, res) => {

  await Maintenance.findByIdAndDelete(req.params.id);

  res.json({ message: "Maintenance record deleted" });
};