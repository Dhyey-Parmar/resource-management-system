const express = require("express");

const router = express.Router();

const bookingLogic = require("../logic/bookingLogic");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");


router.get("/", verifyToken, bookingLogic.getBookings);


router.post("/", verifyToken, bookingLogic.createBooking);


router.put("/:id/status", verifyToken, isAdmin, bookingLogic.updateBookingStatus);


router.delete("/:id", verifyToken, isAdmin, bookingLogic.deleteBooking);


module.exports = router;