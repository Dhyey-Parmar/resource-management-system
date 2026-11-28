const express = require("express");
const router = express.Router();
const cupboardLogic = require("../logic/cupboardLogic");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.get("/", verifyToken, cupboardLogic.getCupboards);
router.post("/", verifyToken, isAdmin, cupboardLogic.addCupboard);
router.put("/:id", verifyToken, isAdmin, cupboardLogic.updateCupboard);
router.delete("/:id", verifyToken, isAdmin, cupboardLogic.deleteCupboard);

module.exports = router;
