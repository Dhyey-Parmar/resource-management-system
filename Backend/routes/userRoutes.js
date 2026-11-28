const express = require("express");

const router = express.Router();

const userLogic = require("../logic/userLogic");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.get("/", verifyToken, isAdmin, userLogic.getUsers);

router.get("/profile", verifyToken, userLogic.getProfile);

router.put("/:id", verifyToken, isAdmin, userLogic.updateUser);

router.delete("/:id", verifyToken, isAdmin, userLogic.deleteUser);

module.exports = router;