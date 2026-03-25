import express from 'express';
import { readData, writeData } from '../utils/dataStore.js';

const router = express.Router();

// GET /api/vendors - List vendors with filters
router.get('/', async (req, res) => {
  try {
    const { state, services, status } = req.query;
    let vendors = await readData('vendors');

    // Apply filters
    if (state) {
      vendors = vendors.filter(v => v.state === state);
    }
    if (services) {
      const serviceList = services.split(',');
      vendors = vendors.filter(v => 
        serviceList.some(s => v.services?.includes(s))
      );
    }
    if (status) {
      vendors = vendors.filter(v => v.status === status);
    }

    res.json({ vendors, total: vendors.length });
  } catch (error) {
    console.error('Error fetching vendors:', error);
    res.status(500).json({ error: 'Failed to fetch vendors' });
  }
});

// POST /api/vendors - Create vendor profile
router.post('/', async (req, res) => {
  try {
    const vendors = await readData('vendors');
    
    const newVendor = {
      id: `vendor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...req.body,
      status: 'pending_verification',
      createdAt: new Date().toISOString(),
      rating: 0,
      reviews: 0
    };

    vendors.push(newVendor);
    await writeData('vendors', vendors);

    res.status(201).json({
      id: newVendor.id,
      status: 'pending_verification',
      message: 'Vendor application submitted successfully'
    });
  } catch (error) {
    console.error('Error creating vendor:', error);
    res.status(500).json({ error: 'Failed to create vendor' });
  }
});

// POST /api/vendors/:id/verify - Verify or reject vendor (admin)
router.post('/:id/verify', async (req, res) => {
  try {
    const { id } = req.params;
    const { action, reason } = req.body;

    let vendors = await readData('vendors');
    const vendorIndex = vendors.findIndex(v => v.id === id);

    if (vendorIndex === -1) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    if (action === 'verify') {
      vendors[vendorIndex].status = 'verified';
      vendors[vendorIndex].verifiedAt = new Date().toISOString();
    } else if (action === 'reject') {
      vendors[vendorIndex].status = 'rejected';
      vendors[vendorIndex].rejectionReason = reason;
    }

    await writeData('vendors', vendors);

    res.json({
      status: vendors[vendorIndex].status,
      message: `Vendor ${action}ed successfully`
    });
  } catch (error) {
    console.error('Error verifying vendor:', error);
    res.status(500).json({ error: 'Failed to verify vendor' });
  }
});

export default router;