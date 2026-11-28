const Booking = require("../models/Booking");

exports.getBookings = async (req, res) => {

  const bookings = await Booking.find()
    .populate("resource")
    .populate("user", "name email");

  res.json(bookings);
};


exports.createBooking = async (req, res) => {

  const booking = await Booking.create({
    resource: req.body.resource,
    user: req.user.id,
    date: req.body.date,
    startTime: req.body.startTime,
    endTime: req.body.endTime
  });

  res.json(booking);
};


exports.updateBookingStatus = async (req, res) => {

  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(booking);
};


exports.deleteBooking = async (req, res) => {

  await Booking.findByIdAndDelete(req.params.id);

  res.json({ message: "Booking deleted" });
};