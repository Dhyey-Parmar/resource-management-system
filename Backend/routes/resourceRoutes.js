const express = require("express");

const router = express.Router();

const resourceLogic = require("../logic/resourceLogic");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.get("/", verifyToken, resourceLogic.getResources);

router.get("/:id", verifyToken, resourceLogic.getResourceById);

router.post("/", verifyToken, isAdmin, resourceLogic.addResource);

router.put("/:id", verifyToken, isAdmin, resourceLogic.updateResource);

router.delete("/:id", verifyToken, isAdmin, resourceLogic.deleteResource);

module.exports = router;