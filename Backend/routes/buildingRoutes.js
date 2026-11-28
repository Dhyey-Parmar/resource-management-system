const express = require("express");

const router = express.Router();

const buildingLogic = require("../logic/buildingLogic");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.get("/", verifyToken, buildingLogic.getBuildings);

router.get("/:id", verifyToken, buildingLogic.getBuildingById);

router.post("/", verifyToken, isAdmin, buildingLogic.addBuilding);

router.put("/:id", verifyToken, isAdmin, buildingLogic.updateBuilding);

router.delete("/:id", verifyToken, isAdmin, buildingLogic.deleteBuilding);

module.exports = router;