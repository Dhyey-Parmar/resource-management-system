const express = require("express");
const router = express.Router();
const facilitiesLogic = require("../logic/facilitiesLogic");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.get("/", verifyToken, facilitiesLogic.getFacilities);
router.post("/", verifyToken, isAdmin, facilitiesLogic.addFacility);
router.put("/:id", verifyToken, isAdmin, facilitiesLogic.updateFacility);
router.delete("/:id", verifyToken, isAdmin, facilitiesLogic.deleteFacility);

module.exports = router;
