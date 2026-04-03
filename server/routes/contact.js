const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Contact Message Schema
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields required' });
    }
    
    if (mongoose.connection.readyState === 1) {
      const contact = new Contact({ name, email, message });
      await contact.save();
    }
    
    res.json({ success: true, message: 'Message received! Benjamin will get back to you soon.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
