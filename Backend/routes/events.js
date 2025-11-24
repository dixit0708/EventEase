const express = require('express');
const Event = require('../models/Event');
const { verifyToken, allowRoles } = require('../middleware/auth');
const upload = require('../utils/uploader');
const router = express.Router();

// Public: list + filters
router.get('/', async (req, res) => {
  try {
    const { q, category, location, sort = 'date' } = req.query;
    const query = {};
    if (q) query.title = { $regex: q, $options: 'i' };
    if (category) query.category = category;
    if (location) query.location = { $regex: location, $options: 'i' };

    const events = await Event.find(query).sort({ [sort]: 1 }).populate('organizer', 'name');
    res.json(events);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// Public: get one
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name');
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// Organizer: create with image upload
router.post('/', verifyToken, allowRoles('organizer', 'admin'), upload.single('image'), async (req, res) => {
  try {
    const imageUrl = req.file?.path || null;
    const event = await Event.create({ ...req.body, imageUrl, organizer: req.user.id });
    res.json(event);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// Organizer: update
router.put('/:id', verifyToken, allowRoles('organizer', 'admin'), async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// Organizer: delete
router.delete('/:id', verifyToken, allowRoles('organizer', 'admin'), async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: 'Event deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
