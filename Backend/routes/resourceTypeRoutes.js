const express = require("express");

const router = express.Router();

const resourceTypeLogic = require("../logic/resourceTypeLogic");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.get("/", verifyToken, resourceTypeLogic.getResourceTypes);

router.get("/:id", verifyToken, resourceTypeLogic.getResourceTypeById);

router.post("/", verifyToken, isAdmin, resourceTypeLogic.addResourceType);

router.put("/:id", verifyToken, isAdmin, resourceTypeLogic.updateResourceType);

router.delete("/:id", verifyToken, isAdmin, resourceTypeLogic.deleteResourceType);

module.exports = router;