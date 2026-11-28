const express = require("express");

const router = express.Router();

const maintenanceLogic = require("../logic/maintenanceLogic");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");


router.get("/", verifyToken, maintenanceLogic.getMaintenance);


router.post("/", verifyToken, maintenanceLogic.reportIssue);


router.put("/:id/status", verifyToken, isAdmin, maintenanceLogic.updateStatus);


router.delete("/:id", verifyToken, isAdmin, maintenanceLogic.deleteRecord);


module.exports = router;