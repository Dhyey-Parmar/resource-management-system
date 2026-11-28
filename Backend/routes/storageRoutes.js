const express = require("express");

const router = express.Router();

const storageLogic = require("../logic/storageLogic");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");


router.get("/", verifyToken, storageLogic.getStorage);


router.post("/", verifyToken, isAdmin, storageLogic.addStorage);


router.put("/:id", verifyToken, isAdmin, storageLogic.updateStorage);


router.delete("/:id", verifyToken, isAdmin, storageLogic.deleteStorage);


module.exports = router;