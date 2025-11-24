const express = require('express');
const { verifyToken, allowRoles } = require('../middleware/auth');
const User = require('../models/User');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const router = express.Router();

router.get('/users', verifyToken, allowRoles('admin'), async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.get('/events', verifyToken, allowRoles('admin'), async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

router.get('/bookings', verifyToken, allowRoles('admin'), async (req, res) => {
  const bookings = await Booking.find().populate('user event');
  res.json(bookings);
});

router.delete('/users/:id', verifyToken, allowRoles('admin'), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User removed' });
});

module.exports = router;
