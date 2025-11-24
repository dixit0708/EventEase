const express = require('express');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const { verifyToken } = require('../middleware/auth');
const router = express.Router();



// Book tickets
router.post('/book', verifyToken, async (req, res) => {
  try {
    const { eventId, tickets = 1 } = req.body;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.attendeesCount + tickets > event.capacity)
      return res.status(400).json({ message: 'Not enough capacity' });

    const booking = await Booking.create({ user: req.user.id, event: eventId, tickets });
    event.attendeesCount += tickets;
    await event.save();

    res.json(booking);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel
router.post('/cancel/:id', verifyToken, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status === 'cancelled') return res.json(booking);

    const event = await Event.findById(booking.event);
    booking.status = 'cancelled';
    await booking.save();

    event.attendeesCount = Math.max(0, event.attendeesCount - booking.tickets);
    await event.save();

    res.json(booking);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// My bookings
router.get('/my', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('event');
    res.json(bookings);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
