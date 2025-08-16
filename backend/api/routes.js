const express = require('express');
const router = express.Router();

// --- Services ---
const aiService = require('../services/aiService');
const pnrService = require('../services/pnrService');
const trainService = require('../services/trainService');
const bookingService = require('../services/bookingService');

// --- API Endpoints ---

// Main chat endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message, context } = req.body;
    const response = await aiService.handleMessage(message, context);
    res.json(response);
  } catch (error) {
    console.error("Chat endpoint error:", error);
    res.status(500).json({ error: 'Error processing chat message.' });
  }
});

// PNR status endpoint
router.get('/pnr/:pnrNumber', (req, res) => {
  const { pnrNumber } = req.params;
  const status = pnrService.checkPnr(pnrNumber);

  if (status) {
    res.json(status);
  } else {
    res.status(404).json({ error: 'PNR not found.' });
  }
});

// Train search endpoint
router.get('/trains', (req, res) => {
    const { from, to, date } = req.query;
    if (!from || !to || !date) {
        return res.status(400).json({ error: "Missing required query parameters: from, to, date." });
    }
    const trains = trainService.searchTrains(from, to, date);
    res.json(trains);
});

// Booking endpoint
router.post('/book', (req, res) => {
    const result = bookingService.bookTicket(req.body);
    if (result.success) {
        res.json(result);
    } else {
        res.status(400).json(result);
    }
});


module.exports = router;
