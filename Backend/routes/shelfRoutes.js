const express = require("express");
const router = express.Router();
const shelfLogic = require("../logic/shelfLogic");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.get("/", verifyToken, shelfLogic.getShelves);
router.post("/", verifyToken, isAdmin, shelfLogic.addShelf);
router.put("/:id", verifyToken, isAdmin, shelfLogic.updateShelf);
router.delete("/:id", verifyToken, isAdmin, shelfLogic.deleteShelf);

module.exports = router;
