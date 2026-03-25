
import express from 'express';
import { readData, writeData } from '../utils/dataStore.js';

const router = express.Router();

// POST /api/analytics - Track event
router.post('/', async (req, res) => {
  try {
    const events = await readData('analytics');
    
    const newEvent = {
      id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...req.body,
      serverTimestamp: new Date().toISOString()
    };

    events.push(newEvent);
    await writeData('analytics', events);

    res.status(201).json({ success: true, eventId: newEvent.id });
  } catch (error) {
    console.error('Error tracking event:', error);
    res.status(500).json({ error: 'Failed to track event' });
  }
});

// GET /api/analytics - Get analytics (admin only)
router.get('/', async (req, res) => {
  try {
    const { event, startDate, endDate, userId } = req.query;
    let events = await readData('analytics');

    // Apply filters
    if (event) {
      events = events.filter(e => e.event === event);
    }
    if (userId) {
      events = events.filter(e => e.payload?.userId === userId);
    }
    if (startDate) {
      events = events.filter(e => new Date(e.timestamp) >= new Date(startDate));
    }
    if (endDate) {
      events = events.filter(e => new Date(e.timestamp) <= new Date(endDate));
    }

    // Calculate summary
    const summary = events.reduce((acc, e) => {
      acc[e.event] = (acc[e.event] || 0) + 1;
      return acc;
    }, {});

    res.json({
      events,
      total: events.length,
      summary
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

export default router;